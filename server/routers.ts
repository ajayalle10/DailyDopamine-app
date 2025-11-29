import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  createActivity,
  deleteActivity,
  getUserActivities,
  updateStreak,
  getUserStreaks,
  getAllBadges,
  getUserBadges,
  getUserStats,
  updateUserPoints,
  createReminder,
  getUserReminders,
  updateReminder,
  deleteReminder,
} from "./db";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  activities: router({
    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          category: z.string().min(1),
          pointsEarned: z.number().optional(),
          completedAt: z.date(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const activity = await createActivity(ctx.user.id, input);
        const points = input.pointsEarned || 10;
        await updateUserPoints(ctx.user.id, points);
        await updateStreak(ctx.user.id, input.category, input.completedAt);
        return activity;
      }),

    list: protectedProcedure
      .input(
        z.object({
          category: z.string().optional(),
          limit: z.number().optional(),
          offset: z.number().optional(),
        })
      )
      .query(async ({ ctx, input }) => {
        return await getUserActivities(ctx.user.id, input);
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return await deleteActivity(input.id, ctx.user.id);
      }),
  }),

  streaks: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserStreaks(ctx.user.id);
    }),

    getByCategory: protectedProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ ctx, input }) => {
        const streaks = await getUserStreaks(ctx.user.id);
        return streaks.find((s) => s.category === input.category);
      }),
  }),

  badges: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserBadges(ctx.user.id);
    }),

    available: publicProcedure.query(async () => {
      return await getAllBadges();
    }),
  }),

  stats: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      return await getUserStats(ctx.user.id);
    }),
  }),

  reminders: router({
    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          scheduledTime: z.date(),
          repeatPattern: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        return await createReminder(ctx.user.id, input);
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      return await getUserReminders(ctx.user.id);
    }),

    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          description: z.string().optional(),
          scheduledTime: z.date().optional(),
          isActive: z.boolean().optional(),
          repeatPattern: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const { id, ...data } = input;
        return await updateReminder(id, ctx.user.id, data);
      }),

    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return await deleteReminder(input.id, ctx.user.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
