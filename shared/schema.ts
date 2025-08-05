import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  age: integer("age").notNull(),
  goal: text("goal").notNull(), // 'lose-weight', 'get-fitter', 'gain-muscle'
  level: text("level").notNull(), // 'beginner', 'intermediate', 'advanced'
  interests: jsonb("interests").$type<string[]>().notNull().default([]),
  weeklyDays: integer("weekly_days").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const workouts = pgTable("workouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  duration: integer("duration").notNull(), // minutes
  difficulty: text("difficulty").notNull(),
  category: text("category").notNull(),
  exercises: jsonb("exercises").$type<Exercise[]>().notNull(),
  ageGroup: text("age_group").notNull(), // 'under-20', '20-35', '36-50', '50-plus'
  interests: jsonb("interests").$type<string[]>().notNull().default([]),
});

export const userWorkoutSessions = pgTable("user_workout_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  workoutId: varchar("workout_id").notNull().references(() => workouts.id),
  completedAt: timestamp("completed_at").defaultNow(),
  duration: integer("duration").notNull(), // actual duration in minutes
  caloriesBurned: integer("calories_burned").notNull(),
  exercises: jsonb("exercises").$type<CompletedExercise[]>().notNull(),
});

export const mealPlans = pgTable("meal_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  calories: integer("calories").notNull(),
  protein: integer("protein").notNull(), // grams
  carbs: integer("carbs").notNull(), // grams
  fats: integer("fats").notNull(), // grams
  mealType: text("meal_type").notNull(), // 'breakfast', 'lunch', 'dinner', 'snack'
  ingredients: jsonb("ingredients").$type<string[]>().notNull(),
  instructions: text("instructions").notNull(),
});

// Type definitions for complex objects
export type Exercise = {
  id: string;
  name: string;
  description: string;
  duration: number; // seconds
  reps?: number;
  sets?: number;
  restTime?: number; // seconds
  imageUrl?: string;
  videoUrl?: string;
};

export type CompletedExercise = Exercise & {
  completedAt: string;
  actualDuration: number;
};

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertWorkoutSchema = createInsertSchema(workouts).omit({
  id: true,
});

export const insertUserWorkoutSessionSchema = createInsertSchema(userWorkoutSessions).omit({
  id: true,
  completedAt: true,
});

export const insertMealPlanSchema = createInsertSchema(mealPlans).omit({
  id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Workout = typeof workouts.$inferSelect;
export type InsertWorkout = z.infer<typeof insertWorkoutSchema>;

export type UserWorkoutSession = typeof userWorkoutSessions.$inferSelect;
export type InsertUserWorkoutSession = z.infer<typeof insertUserWorkoutSessionSchema>;

export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = z.infer<typeof insertMealPlanSchema>;
