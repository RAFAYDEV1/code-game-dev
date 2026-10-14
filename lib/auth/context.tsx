'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserProfile } from '../db/types';
import { db } from '../db/client';
import { isSupabaseConfigured } from '../db/supabase';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string; mustChangePassword?: boolean; role?: UserProfile['role'] }>;
  signup: (data: { name: string; email: string; password: string; bio?: string; github?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<boolean>;
  changePassword: (newPassword: string) => Promise<{ success: boolean; error?: string }>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_KEY = 'devquest_session_user_id';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const refreshUser = async () => {
    if (typeof window === 'undefined') return;
    const sessionUserId = localStorage.getItem(SESSION_KEY);
    const found = isSupabaseConfigured()
      ? await db.getAuthenticatedUser()
      : sessionUserId
        ? await db.getUserById(sessionUserId)
        : null;
    if (found) {
      setUser(found);
    } else {
      localStorage.removeItem(SESSION_KEY);
      setUser(null);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    db.initDefaultSeed();
    refreshUser();
  }, []);

  const login = async (email: string, password?: string) => {
    const result = await db.authenticate(email, password || '');
    const foundUser = result.user;
    if (!foundUser) return { success: false, error: result.error };

    // Role-based status checks:
    // Students MUST be approved by admin!
    if (foundUser.role === 'student') {
      if (foundUser.status === 'pending') {
        if (isSupabaseConfigured()) await db.signOut();
        return {
          success: false,
          error: 'Your invitation is currently pending review by the Grandmaster Admin. Please wait for enrollment approval.',
        };
      }
      if (foundUser.status === 'rejected') {
        if (isSupabaseConfigured()) await db.signOut();
        return {
          success: false,
          error: 'Your student application was not approved by the administrator.',
        };
      }
    }

    // Save session
    if (!isSupabaseConfigured()) localStorage.setItem(SESSION_KEY, foundUser.id);
    setUser(foundUser);

    // If admin has must_change_password flag
    if (foundUser.must_change_password) {
      return { success: true, mustChangePassword: true, role: foundUser.role };
    }

    return { success: true, mustChangePassword: false, role: foundUser.role };
  };

  const signup = async (data: {
    name: string;
    email: string;
    password: string;
    bio?: string;
    github?: string;
  }) => {
    const res = await db.registerStudent(data);
    if (res.error) {
      return { success: false, error: res.error };
    }
    return { success: true };
  };

  const logout = async () => {
    await db.signOut();
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    router.push('/login');
  };

  const updateProfile = async (updates: Partial<UserProfile>): Promise<boolean> => {
    if (!user) return false;
    const updated = await db.updateUserProfile(user.id, updates);
    if (updated) {
      setUser(updated);
      return true;
    }
    return false;
  };

  const changePassword = async (newPassword: string): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'Not authenticated.' };
    const res = await db.changePassword(user.id, newPassword);
    if (res.success) {
      const refreshed = isSupabaseConfigured()
        ? await db.getAuthenticatedUser()
        : await db.getUserById(user.id);
      if (refreshed) setUser(refreshed);
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        changePassword,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
