import {
  UserProfile,
  Course,
  Module,
  Lesson,
  Quiz,
  MiniProject,
  StudentModuleAccess,
  StudentLessonProgress,
  StudentQuizAttempt,
  StudentProjectSubmission,
  StudentBadge,
  PerformanceStats,
} from './types';
import {
  INITIAL_ADMIN,
  INITIAL_STUDENTS,
  INITIAL_COURSES,
  INITIAL_MODULES,
  INITIAL_LESSONS,
  INITIAL_QUIZZES,
  INITIAL_MINI_PROJECTS,
} from './seed-data';
import { supabase, isSupabaseConfigured } from './supabase';

const STORAGE_KEYS = {
  USERS: 'devquest_users_v1',
  COURSES: 'devquest_courses_v1',
  MODULES: 'devquest_modules_v1',
  LESSONS: 'devquest_lessons_v1',
  LESSON_SEED_VERSION: 'devquest_lesson_seed_version',
  QUIZZES: 'devquest_quizzes_v1',
  PROJECTS: 'devquest_projects_v1',
  MODULE_ACCESS: 'devquest_module_access_v1',
  LESSON_PROGRESS: 'devquest_lesson_progress_v1',
  QUIZ_ATTEMPTS: 'devquest_quiz_attempts_v1',
  PROJECT_SUBMISSIONS: 'devquest_project_submissions_v1',
  BADGES: 'devquest_badges_v1',
};

class DatabaseClient {
  private isBrowser(): boolean {
    return typeof window !== 'undefined';
  }

  private getItem<T>(key: string, fallback: T): T {
    if (!this.isBrowser()) return fallback;
    try {
      const item = localStorage.getItem(key);
      if (!item) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return fallback;
      }
      return JSON.parse(item) as T;
    } catch {
      return fallback;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (!this.isBrowser()) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Failed to write to localStorage for key ${key}:`, e);
    }
  }

  public resetToFactory(): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.MODULES);
    localStorage.removeItem(STORAGE_KEYS.LESSONS);
    localStorage.removeItem(STORAGE_KEYS.LESSON_SEED_VERSION);
    localStorage.removeItem(STORAGE_KEYS.QUIZZES);
    localStorage.removeItem(STORAGE_KEYS.PROJECTS);
    localStorage.removeItem(STORAGE_KEYS.MODULE_ACCESS);
    localStorage.removeItem(STORAGE_KEYS.LESSON_PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.QUIZ_ATTEMPTS);
    localStorage.removeItem(STORAGE_KEYS.PROJECT_SUBMISSIONS);
    localStorage.removeItem(STORAGE_KEYS.BADGES);

    // Initialize with fresh seed data
    this.initDefaultSeed();
  }

  public initDefaultSeed(): void {
    if (!this.isBrowser()) return;
    const existingUsers = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!existingUsers) {
      this.setItem(STORAGE_KEYS.USERS, [INITIAL_ADMIN, ...INITIAL_STUDENTS]);
      this.setItem(STORAGE_KEYS.COURSES, INITIAL_COURSES);
      this.setItem(STORAGE_KEYS.MODULES, INITIAL_MODULES);
      this.setItem(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
      this.setItem(STORAGE_KEYS.QUIZZES, INITIAL_QUIZZES);
      this.setItem(STORAGE_KEYS.PROJECTS, INITIAL_MINI_PROJECTS);

      // Seed access: By requirement, modules are locked by default for students!
      // We will unlock Module 1 for sample student Kai Swiftcode so he has a starting module
      const initialAccess: StudentModuleAccess[] = [
        {
          id: 'acc-1',
          student_id: 'student-001',
          module_id: 'mod-html',
          is_unlocked: true,
          unlocked_at: new Date().toISOString(),
        },
      ];
      this.setItem(STORAGE_KEYS.MODULE_ACCESS, initialAccess);

      // Seed lesson progress for sample student Kai
      const initialProgress: StudentLessonProgress[] = [
        {
          id: 'prog-1',
          student_id: 'student-001',
          lesson_id: 'lesson-html-1',
          completed: true,
          completed_at: new Date().toISOString(),
        },
      ];
      this.setItem(STORAGE_KEYS.LESSON_PROGRESS, initialProgress);

      const initialBadges: StudentBadge[] = [
        {
          id: 'bdg-1',
          student_id: 'student-001',
          badge_name: 'First Step',
          badge_icon: 'footprints',
          description: 'Enrolled in the WebDev Academy.',
          awarded_at: new Date().toISOString(),
        },
      ];
      this.setItem(STORAGE_KEYS.BADGES, initialBadges);
    }

    if (localStorage.getItem(STORAGE_KEYS.LESSON_SEED_VERSION) !== '3') {
      const lessons = this.getItem<Lesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
      const seedById = new Map(INITIAL_LESSONS.map((lesson) => [lesson.id, lesson]));
      const updatedLessons = lessons.map((lesson) => {
        const tutorialSteps = seedById.get(lesson.id)?.tutorial_steps;
        return tutorialSteps ? { ...lesson, tutorial_steps: tutorialSteps } : lesson;
      });
      const lessonIds = new Set(updatedLessons.map((lesson) => lesson.id));
      const newLessons = INITIAL_LESSONS.filter((lesson) => !lessonIds.has(lesson.id));
      this.setItem(STORAGE_KEYS.LESSONS, [...updatedLessons, ...newLessons]);
      localStorage.setItem(STORAGE_KEYS.LESSON_SEED_VERSION, '3');
    }
  }

  // --- USER OPERATIONS ---
  public async getUsers(): Promise<UserProfile[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.from('profiles').select('*');
      if (error) {
        console.error('Failed to load profiles from Supabase:', error.message);
        return [];
      }
      return (data || []) as UserProfile[];
    }
    return this.getItem<UserProfile[]>(STORAGE_KEYS.USERS, [INITIAL_ADMIN, ...INITIAL_STUDENTS]);
  }

  public async authenticate(email: string, password: string): Promise<{ user: UserProfile | null; error?: string }> {
    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.user) {
        return { user: null, error: error?.message || 'Authentication failed.' };
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      if (profileError || !profile) {
        await supabase.auth.signOut();
        return { user: null, error: 'No academy profile is linked to this account.' };
      }
      return { user: profile as UserProfile };
    }

    const foundUser = await this.getUserByEmail(email);
    if (!foundUser) return { user: null, error: 'No account found with this email address.' };
    if (foundUser.password && foundUser.password !== password) {
      return { user: null, error: 'Invalid password. Please check your credentials.' };
    }
    return { user: foundUser };
  }

  public async getAuthenticatedUser(): Promise<UserProfile | null> {
    if (!isSupabaseConfigured() || !supabase) return null;
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .maybeSingle();
    return error || !data ? null : (data as UserProfile);
  }

  public async signOut(): Promise<void> {
    if (isSupabaseConfigured() && supabase) await supabase.auth.signOut();
  }

  public async getUserById(id: string): Promise<UserProfile | null> {
    const users = await this.getUsers();
    return users.find((u) => u.id === id) || null;
  }

  public async getUserByEmail(email: string): Promise<UserProfile | null> {
    const users = await this.getUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  public async registerStudent(data: {
    name: string;
    email: string;
    password: string;
    bio?: string;
    github?: string;
  }): Promise<{ user: UserProfile | null; error?: string }> {
    if (isSupabaseConfigured() && supabase) {
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            name: data.name,
            bio: data.bio || 'Aspiring Web Developer',
            github: data.github || '',
          },
        },
      });
      if (error) return { user: null, error: error.message };
      if (!authData.user) return { user: null, error: 'Supabase did not return a new account.' };
      if (authData.session) await supabase.auth.signOut();

      return {
        user: {
          id: authData.user.id,
          email: data.email,
          name: data.name,
          role: 'student',
          avatar: 'wizard',
          bio: data.bio || 'Aspiring Web Developer',
          github: data.github || '',
          status: 'pending',
          must_change_password: false,
          xp: 0,
          level: 1,
          streak_days: 0,
          created_at: authData.user.created_at,
        },
      };
    }

    const users = await this.getUsers();
    const existing = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
    if (existing) {
      return { user: null, error: 'A student or admin with this email is already registered.' };
    }

    const newUser: UserProfile = {
      id: `student-${Date.now()}`,
      email: data.email,
      password: data.password,
      name: data.name,
      role: 'student',
      avatar: 'wizard',
      bio: data.bio || 'Aspiring Web Developer',
      github: data.github || '',
      status: 'pending', // Pending admin approval as requested!
      must_change_password: false,
      xp: 0,
      level: 1,
      streak_days: 1,
      last_active: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    users.push(newUser);
    this.setItem(STORAGE_KEYS.USERS, users);

    return { user: newUser };
  }

  public async updateUserProfile(
    userId: string,
    updates: Partial<UserProfile>
  ): Promise<UserProfile | null> {
    if (isSupabaseConfigured() && supabase) {
      const profileUpdates = { ...updates };
      delete profileUpdates.password;
      const { data, error } = await supabase
        .from('profiles')
        .update(profileUpdates)
        .eq('id', userId)
        .select()
        .maybeSingle();
      if (error || !data) return null;
      return data as UserProfile;
    }

    const users = await this.getUsers();
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) return null;

    users[index] = { ...users[index], ...updates };
    this.setItem(STORAGE_KEYS.USERS, users);

    return users[index];
  }

  public async changePassword(
    userId: string,
    newPassword: string
  ): Promise<{ success: boolean; error?: string }> {
    if (isSupabaseConfigured() && supabase) {
      const { error: authError } = await supabase.auth.updateUser({ password: newPassword });
      if (authError) return { success: false, error: authError.message };
      const { error } = await supabase
        .from('profiles')
        .update({ must_change_password: false })
        .eq('id', userId);
      if (error) return { success: false, error: error.message };
      return { success: true };
    }

    const users = await this.getUsers();
    const user = users.find((u) => u.id === userId);
    if (!user) return { success: false, error: 'User not found.' };

    user.password = newPassword;
    user.must_change_password = false; // Resolved first-login password change!

    this.setItem(STORAGE_KEYS.USERS, users);

    return { success: true };
  }

  public async updateStudentStatus(
    studentId: string,
    status: 'approved' | 'rejected'
  ): Promise<boolean> {
    if (isSupabaseConfigured() && supabase) {
      const { error } = await supabase.from('profiles').update({ status }).eq('id', studentId);
      return !error;
    }

    const users = await this.getUsers();
    const student = users.find((u) => u.id === studentId);
    if (!student) return false;

    student.status = status;
    this.setItem(STORAGE_KEYS.USERS, users);

    return true;
  }

  // --- COURSES & MODULES ---
  public async getCourses(): Promise<Course[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data } = await supabase.from('courses').select('*').order('order_index');
      if (data && data.length > 0) return data as Course[];
    }
    return this.getItem<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
  }

  public async getModules(): Promise<Module[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data } = await supabase.from('modules').select('*').order('order_index');
      if (data && data.length > 0) return data as Module[];
    }
    return this.getItem<Module[]>(STORAGE_KEYS.MODULES, INITIAL_MODULES);
  }

  public async getModuleById(id: string): Promise<Module | null> {
    const modules = await this.getModules();
    return modules.find((m) => m.id === id) || null;
  }

  public async saveModule(moduleData: Module): Promise<Module> {
    const modules = await this.getModules();
    const index = modules.findIndex((m) => m.id === moduleData.id);
    if (index >= 0) {
      modules[index] = moduleData;
    } else {
      modules.push(moduleData);
    }
    this.setItem(STORAGE_KEYS.MODULES, modules);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('modules').upsert([moduleData]);
    }
    return moduleData;
  }

  public async deleteModule(moduleId: string): Promise<boolean> {
    let modules = await this.getModules();
    modules = modules.filter((m) => m.id !== moduleId);
    this.setItem(STORAGE_KEYS.MODULES, modules);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('modules').delete().eq('id', moduleId);
    }
    return true;
  }

  // --- LESSONS ---
  public async getLessons(): Promise<Lesson[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data } = await supabase.from('lessons').select('*').order('order_index');
      if (data && data.length > 0) return data as Lesson[];
    }
    return this.getItem<Lesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
  }

  public async getLessonsByModule(moduleId: string): Promise<Lesson[]> {
    const lessons = await this.getLessons();
    return lessons
      .filter((l) => l.module_id === moduleId)
      .sort((a, b) => a.order_index - b.order_index);
  }

  public async getLessonById(id: string): Promise<Lesson | null> {
    const lessons = await this.getLessons();
    return lessons.find((l) => l.id === id) || null;
  }

  public async saveLesson(lessonData: Lesson): Promise<Lesson> {
    const lessons = await this.getLessons();
    const index = lessons.findIndex((l) => l.id === lessonData.id);
    if (index >= 0) {
      lessons[index] = lessonData;
    } else {
      lessons.push(lessonData);
    }
    this.setItem(STORAGE_KEYS.LESSONS, lessons);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('lessons').upsert([lessonData]);
    }
    return lessonData;
  }

  public async deleteLesson(lessonId: string): Promise<boolean> {
    let lessons = await this.getLessons();
    lessons = lessons.filter((l) => l.id !== lessonId);
    this.setItem(STORAGE_KEYS.LESSONS, lessons);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('lessons').delete().eq('id', lessonId);
    }
    return true;
  }

  // --- QUIZZES ---
  public async getQuizzes(): Promise<Quiz[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data } = await supabase.from('quizzes').select('*');
      if (data && data.length > 0) return data as Quiz[];
    }
    return this.getItem<Quiz[]>(STORAGE_KEYS.QUIZZES, INITIAL_QUIZZES);
  }

  public async getQuizById(id: string): Promise<Quiz | null> {
    const quizzes = await this.getQuizzes();
    return quizzes.find((q) => q.id === id) || null;
  }

  public async getQuizByModuleId(moduleId: string): Promise<Quiz | null> {
    const quizzes = await this.getQuizzes();
    return quizzes.find((q) => q.module_id === moduleId) || null;
  }

  public async saveQuiz(quizData: Quiz): Promise<Quiz> {
    const quizzes = await this.getQuizzes();
    const index = quizzes.findIndex((q) => q.id === quizData.id);
    if (index >= 0) {
      quizzes[index] = quizData;
    } else {
      quizzes.push(quizData);
    }
    this.setItem(STORAGE_KEYS.QUIZZES, quizzes);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('quizzes').upsert([quizData]);
    }
    return quizData;
  }

  // --- MINI PROJECTS ---
  public async getProjects(): Promise<MiniProject[]> {
    this.initDefaultSeed();
    if (isSupabaseConfigured() && supabase) {
      const { data } = await supabase.from('mini_projects').select('*');
      if (data && data.length > 0) return data as MiniProject[];
    }
    return this.getItem<MiniProject[]>(STORAGE_KEYS.PROJECTS, INITIAL_MINI_PROJECTS);
  }

  public async getProjectById(id: string): Promise<MiniProject | null> {
    const projects = await this.getProjects();
    return projects.find((p) => p.id === id) || null;
  }

  public async getProjectByModuleId(moduleId: string): Promise<MiniProject | null> {
    const projects = await this.getProjects();
    return projects.find((p) => p.module_id === moduleId) || null;
  }

  public async saveProject(projectData: MiniProject): Promise<MiniProject> {
    const projects = await this.getProjects();
    const index = projects.findIndex((p) => p.id === projectData.id);
    if (index >= 0) {
      projects[index] = projectData;
    } else {
      projects.push(projectData);
    }
    this.setItem(STORAGE_KEYS.PROJECTS, projects);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('mini_projects').upsert([projectData]);
    }
    return projectData;
  }

  // --- MODULE ACCESS (ADMIN LOCK/UNLOCK FOR SPECIFIC STUDENTS) ---
  public async getStudentModuleAccess(studentId: string): Promise<StudentModuleAccess[]> {
    this.initDefaultSeed();
    const allAccess = this.getItem<StudentModuleAccess[]>(STORAGE_KEYS.MODULE_ACCESS, []);
    return allAccess.filter((a) => a.student_id === studentId);
  }

  public async isModuleUnlockedForStudent(studentId: string, moduleId: string): Promise<boolean> {
    const accessList = await this.getStudentModuleAccess(studentId);
    const found = accessList.find((a) => a.module_id === moduleId);
    return found ? found.is_unlocked : false; // Locked by default unless explicitly unlocked!
  }

  public async setStudentModuleAccess(
    studentId: string,
    moduleId: string,
    isUnlocked: boolean
  ): Promise<boolean> {
    const allAccess = this.getItem<StudentModuleAccess[]>(STORAGE_KEYS.MODULE_ACCESS, []);
    const index = allAccess.findIndex(
      (a) => a.student_id === studentId && a.module_id === moduleId
    );

    if (index >= 0) {
      allAccess[index].is_unlocked = isUnlocked;
      allAccess[index].unlocked_at = new Date().toISOString();
    } else {
      allAccess.push({
        id: `acc-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        student_id: studentId,
        module_id: moduleId,
        is_unlocked: isUnlocked,
        unlocked_at: new Date().toISOString(),
      });
    }

    this.setItem(STORAGE_KEYS.MODULE_ACCESS, allAccess);

    if (isSupabaseConfigured() && supabase) {
      await supabase.from('student_module_access').upsert({
        student_id: studentId,
        module_id: moduleId,
        is_unlocked: isUnlocked,
        unlocked_at: new Date().toISOString(),
      });
    }

    return true;
  }

  public async unlockAllModulesForStudent(studentId: string): Promise<void> {
    const modules = await this.getModules();
    for (const mod of modules) {
      await this.setStudentModuleAccess(studentId, mod.id, true);
    }
  }

  public async lockAllModulesForStudent(studentId: string): Promise<void> {
    const modules = await this.getModules();
    for (const mod of modules) {
      await this.setStudentModuleAccess(studentId, mod.id, false);
    }
  }

  // --- PROGRESS & XP TRACKING ---
  public async getStudentLessonProgress(studentId: string): Promise<StudentLessonProgress[]> {
    this.initDefaultSeed();
    const allProgress = this.getItem<StudentLessonProgress[]>(STORAGE_KEYS.LESSON_PROGRESS, []);
    return allProgress.filter((p) => p.student_id === studentId);
  }

  public async completeLesson(
    studentId: string,
    lessonId: string,
    xpAward: number = 50
  ): Promise<{ alreadyCompleted: boolean; xpEarned: number; newTotalXp: number; newLevel: number }> {
    const allProgress = this.getItem<StudentLessonProgress[]>(STORAGE_KEYS.LESSON_PROGRESS, []);
    const existing = allProgress.find(
      (p) => p.student_id === studentId && p.lesson_id === lessonId && p.completed
    );

    const user = await this.getUserById(studentId);
    let currentXp = user ? user.xp : 0;
    let currentLevel = user ? user.level : 1;

    if (existing) {
      return {
        alreadyCompleted: true,
        xpEarned: 0,
        newTotalXp: currentXp,
        newLevel: currentLevel,
      };
    }

    allProgress.push({
      id: `prog-${Date.now()}`,
      student_id: studentId,
      lesson_id: lessonId,
      completed: true,
      completed_at: new Date().toISOString(),
    });
    this.setItem(STORAGE_KEYS.LESSON_PROGRESS, allProgress);

    // Award XP
    currentXp += xpAward;
    currentLevel = Math.floor(currentXp / 300) + 1;

    await this.updateUserProfile(studentId, {
      xp: currentXp,
      level: currentLevel,
      last_active: new Date().toISOString(),
    });

    return {
      alreadyCompleted: false,
      xpEarned: xpAward,
      newTotalXp: currentXp,
      newLevel: currentLevel,
    };
  }

  // --- QUIZ ATTEMPTS ---
  public async getStudentQuizAttempts(studentId: string): Promise<StudentQuizAttempt[]> {
    this.initDefaultSeed();
    const attempts = this.getItem<StudentQuizAttempt[]>(STORAGE_KEYS.QUIZ_ATTEMPTS, []);
    return attempts.filter((a) => a.student_id === studentId);
  }

  public async recordQuizAttempt(
    studentId: string,
    quizId: string,
    score: number,
    total: number,
    passed: boolean,
    xpReward: number
  ): Promise<StudentQuizAttempt> {
    const attempts = this.getItem<StudentQuizAttempt[]>(STORAGE_KEYS.QUIZ_ATTEMPTS, []);
    const attempt: StudentQuizAttempt = {
      id: `att-${Date.now()}`,
      student_id: studentId,
      quiz_id: quizId,
      score,
      total,
      passed,
      attempted_at: new Date().toISOString(),
    };
    attempts.push(attempt);
    this.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, attempts);

    if (passed) {
      const user = await this.getUserById(studentId);
      if (user) {
        const newXp = user.xp + xpReward;
        const newLevel = Math.floor(newXp / 300) + 1;
        await this.updateUserProfile(studentId, {
          xp: newXp,
          level: newLevel,
          last_active: new Date().toISOString(),
        });
      }
    }

    return attempt;
  }

  // --- MINI-PROJECT SUBMISSIONS ---
  public async getStudentProjectSubmissions(studentId: string): Promise<StudentProjectSubmission[]> {
    this.initDefaultSeed();
    const submissions = this.getItem<StudentProjectSubmission[]>(
      STORAGE_KEYS.PROJECT_SUBMISSIONS,
      []
    );
    return submissions.filter((s) => s.student_id === studentId);
  }

  public async submitProject(
    studentId: string,
    projectId: string,
    code: { html: string; css: string; js: string },
    liveUrl?: string,
    githubUrl?: string
  ): Promise<StudentProjectSubmission> {
    const submissions = this.getItem<StudentProjectSubmission[]>(
      STORAGE_KEYS.PROJECT_SUBMISSIONS,
      []
    );
    const newSubmission: StudentProjectSubmission = {
      id: `sub-${Date.now()}`,
      student_id: studentId,
      project_id: projectId,
      code,
      live_url: liveUrl,
      github_url: githubUrl,
      status: 'submitted',
      submitted_at: new Date().toISOString(),
    };
    submissions.push(newSubmission);
    this.setItem(STORAGE_KEYS.PROJECT_SUBMISSIONS, submissions);
    return newSubmission;
  }

  // --- BADGES ---
  public async getStudentBadges(studentId: string): Promise<StudentBadge[]> {
    this.initDefaultSeed();
    const badges = this.getItem<StudentBadge[]>(STORAGE_KEYS.BADGES, []);
    return badges.filter((b) => b.student_id === studentId);
  }

  public async awardBadge(
    studentId: string,
    badgeName: string,
    badgeIcon: string,
    description: string
  ): Promise<StudentBadge> {
    const badges = this.getItem<StudentBadge[]>(STORAGE_KEYS.BADGES, []);
    const newBadge: StudentBadge = {
      id: `bdg-${Date.now()}`,
      student_id: studentId,
      badge_name: badgeName,
      badge_icon: badgeIcon,
      description,
      awarded_at: new Date().toISOString(),
    };
    badges.push(newBadge);
    this.setItem(STORAGE_KEYS.BADGES, badges);
    return newBadge;
  }

  // --- PERFORMANCE METRICS SUMMARY (FOR ADMIN TRACKING & STUDENT STATS) ---
  public async getStudentPerformance(studentId: string): Promise<PerformanceStats> {
    const [lessons, progress, attempts, submissions, user] = await Promise.all([
      this.getLessons(),
      this.getStudentLessonProgress(studentId),
      this.getStudentQuizAttempts(studentId),
      this.getStudentProjectSubmissions(studentId),
      this.getUserById(studentId),
    ]);

    const totalLessons = lessons.length;
    const completedLessons = progress.filter((p) => p.completed).length;
    const completionPercentage =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    const quizzesAttempted = attempts.length;
    const quizzesPassed = attempts.filter((a) => a.passed).length;
    const averageQuizScore =
      quizzesAttempted > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + (a.score / (a.total || 1)) * 100, 0) / quizzesAttempted
          )
        : 0;

    return {
      totalLessons,
      completedLessons,
      completionPercentage,
      quizzesAttempted,
      quizzesPassed,
      averageQuizScore,
      projectsSubmitted: submissions.length,
      totalXp: user?.xp || 0,
      level: user?.level || 1,
    };
  }
}

export const db = new DatabaseClient();
