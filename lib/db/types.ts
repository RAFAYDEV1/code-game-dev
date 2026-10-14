export type UserRole = 'admin' | 'student';
export type UserStatus = 'pending' | 'approved' | 'rejected';

export interface UserProfile {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: UserRole;
  avatar: string;
  bio?: string;
  github?: string;
  status: UserStatus;
  must_change_password: boolean;
  xp: number;
  level: number;
  streak_days: number;
  last_active?: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  order_index: number;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  slug: string;
  description: string;
  category: 'html' | 'css' | 'js' | 'logic' | 'react' | 'ai';
  order_index: number;
  xp_reward: number;
  badge_name: string;
  badge_icon: string;
  created_at: string;
}

export interface CodeBundle {
  html: string;
  css: string;
  js: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  slug: string;
  order_index: number;
  xp_reward: number;
  duration_mins: number;
  summary: string;
  theory_content: string;
  tutorial_steps?: string[];
  starter_code: CodeBundle;
  solution_code?: CodeBundle;
  instructions: string[];
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  module_id: string;
  title: string;
  description: string;
  passing_percentage: number;
  xp_reward: number;
  questions: QuizQuestion[];
  created_at: string;
}

export interface MiniProject {
  id: string;
  module_id: string;
  title: string;
  description: string;
  requirements: string[];
  starter_code: CodeBundle;
  xp_reward: number;
  created_at: string;
}

export interface StudentModuleAccess {
  id: string;
  student_id: string;
  module_id: string;
  is_unlocked: boolean;
  unlocked_at?: string;
}

export interface StudentLessonProgress {
  id: string;
  student_id: string;
  lesson_id: string;
  completed: boolean;
  completed_at?: string;
}

export interface StudentQuizAttempt {
  id: string;
  student_id: string;
  quiz_id: string;
  score: number;
  total: number;
  passed: boolean;
  attempted_at: string;
}

export interface StudentProjectSubmission {
  id: string;
  student_id: string;
  project_id: string;
  code: CodeBundle;
  live_url?: string;
  github_url?: string;
  status: 'submitted' | 'reviewed' | 'approved';
  admin_feedback?: string;
  submitted_at: string;
}

export interface StudentBadge {
  id: string;
  student_id: string;
  badge_name: string;
  badge_icon: string;
  description: string;
  awarded_at: string;
}

export interface PerformanceStats {
  totalLessons: number;
  completedLessons: number;
  completionPercentage: number;
  quizzesAttempted: number;
  quizzesPassed: number;
  averageQuizScore: number;
  projectsSubmitted: number;
  totalXp: number;
  level: number;
}
