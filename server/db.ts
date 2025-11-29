import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  activities,
  streaks,
  badgeDefinitions,
  userBadges,
  reminders,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Activity helpers
 */
export async function createActivity(
  userId: number,
  data: {
    title: string;
    description?: string;
    category: string;
    pointsEarned?: number;
    completedAt: Date;
  }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(activities).values({
    userId,
    title: data.title,
    description: data.description,
    category: data.category,
    pointsEarned: data.pointsEarned || 10,
    completedAt: data.completedAt,
  });

  return result;
}

export async function getUserActivities(
  userId: number,
  options?: { category?: string; limit?: number; offset?: number }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(activities)
    .where(eq(activities.userId, userId))
    .orderBy((t: any) => t.completedAt);

  let filtered = result;
  if (options?.category) {
    filtered = result.filter((a) => a.category === options.category);
  }

  if (options?.offset) {
    filtered = filtered.slice(options.offset);
  }
  if (options?.limit) {
    filtered = filtered.slice(0, options.limit);
  }

  return filtered;
}

export async function deleteActivity(activityId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .delete(activities)
    .where(eq(activities.id, activityId) && eq(activities.userId, userId));
}

/**
 * Streak helpers
 */
export async function getOrCreateStreak(
  userId: number,
  category: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db
    .select()
    .from(streaks)
    .where(eq(streaks.userId, userId) && eq(streaks.category, category))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  await db.insert(streaks).values({
    userId,
    category,
    currentCount: 0,
    longestCount: 0,
  });

  const created = await db
    .select()
    .from(streaks)
    .where(eq(streaks.userId, userId) && eq(streaks.category, category))
    .limit(1);

  return created[0];
}

export async function updateStreak(
  userId: number,
  category: string,
  activityDate: Date
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const streak = await getOrCreateStreak(userId, category);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastDate = streak.lastActivityDate
    ? new Date(streak.lastActivityDate)
    : null;
  if (lastDate) {
    lastDate.setHours(0, 0, 0, 0);
  }

  const activityDateNormalized = new Date(activityDate);
  activityDateNormalized.setHours(0, 0, 0, 0);

  let newCount = streak.currentCount;
  const timeDiff = today.getTime() - (lastDate?.getTime() || 0);
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  if (daysDiff === 1) {
    newCount = streak.currentCount + 1;
  } else if (daysDiff === 0) {
    newCount = streak.currentCount;
  } else {
    newCount = 1;
  }

  const newLongest = Math.max(newCount, streak.longestCount);

  await db
    .update(streaks)
    .set({
      currentCount: newCount,
      longestCount: newLongest,
      lastActivityDate: today,
    })
    .where(eq(streaks.id, streak.id));

  return { currentCount: newCount, longestCount: newLongest };
}

export async function getUserStreaks(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(streaks).where(eq(streaks.userId, userId));
}

/**
 * Badge helpers
 */
export async function getAllBadges() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(badgeDefinitions);
}

export async function getUserBadges(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select({
      badge: badgeDefinitions,
      earnedAt: userBadges.earnedAt,
    })
    .from(userBadges)
    .innerJoin(badgeDefinitions, eq(userBadges.badgeId, badgeDefinitions.id))
    .where(eq(userBadges.userId, userId));
}

export async function awardBadge(userId: number, badgeId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db
    .select()
    .from(userBadges)
    .where(eq(userBadges.userId, userId) && eq(userBadges.badgeId, badgeId))
    .limit(1);

  if (existing.length > 0) {
    return existing[0];
  }

  return await db.insert(userBadges).values({
    userId,
    badgeId,
  });
}

/**
 * User stats helpers
 */
export async function updateUserPoints(userId: number, pointsToAdd: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (user.length === 0) throw new Error("User not found");

  const newTotal = (user[0].totalPoints || 0) + pointsToAdd;

  await db
    .update(users)
    .set({ totalPoints: newTotal })
    .where(eq(users.id, userId));

  return newTotal;
}

export async function getUserStats(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (user.length === 0) throw new Error("User not found");

  const userStreaks = await getUserStreaks(userId);
  const userBadges = await getUserBadges(userId);
  const activities = await getUserActivities(userId);

  return {
    user: user[0],
    streaks: userStreaks,
    badges: userBadges,
    activityCount: activities.length,
  };
}

/**
 * Reminder helpers
 */
export async function createReminder(
  userId: number,
  data: {
    title: string;
    description?: string;
    scheduledTime: Date;
    repeatPattern?: string;
  }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(reminders).values({
    userId,
    title: data.title,
    description: data.description,
    scheduledTime: data.scheduledTime,
    repeatPattern: data.repeatPattern,
  });
}

export async function getUserReminders(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .select()
    .from(reminders)
    .where(eq(reminders.userId, userId));
}

export async function updateReminder(
  reminderId: number,
  userId: number,
  data: Partial<{
    title: string;
    description: string;
    scheduledTime: Date;
    isActive: boolean;
    repeatPattern: string;
  }>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(reminders)
    .set(data)
    .where(eq(reminders.id, reminderId) && eq(reminders.userId, userId));
}

export async function deleteReminder(reminderId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .delete(reminders)
    .where(eq(reminders.id, reminderId) && eq(reminders.userId, userId));
}
