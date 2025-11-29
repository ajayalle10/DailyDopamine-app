export interface Activity {
  id: number;
  userId: number;
  title: string;
  description: string | null | undefined;
  category: string;
  pointsEarned: number;
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Streak {
  id: number;
  userId: number;
  category: string;
  currentCount: number;
  longestCount: number;
  lastActivityDate?: Date;
  startDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Badge {
  id: number;
  name: string;
  description: string | null | undefined;
  icon: string | null | undefined;
  requirement: string;
  requirementValue: number;
  createdAt: Date;
}

export interface UserBadge {
  badge: Badge;
  earnedAt: Date;
}

export interface User {
  id: number;
  openId: string;
  name?: string;
  email?: string;
  loginMethod?: string;
  role: "user" | "admin";
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
}

export interface Reminder {
  id: number;
  userId: number;
  title: string;
  description?: string;
  scheduledTime: Date;
  isActive: boolean;
  repeatPattern?: string;
  createdAt: Date;
  updatedAt: Date;
}
