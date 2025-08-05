import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertUserWorkoutSessionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid user data", error });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user", error });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const updates = insertUserSchema.partial().parse(req.body);
      const user = await storage.updateUser(req.params.id, updates);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data", error });
    }
  });

  // Workout routes
  app.get("/api/workouts/recommended/:userId", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Determine age group for workout recommendations
      let ageGroup = "20-35";
      if (user.age < 20) ageGroup = "under-20";
      else if (user.age >= 20 && user.age <= 35) ageGroup = "20-35";
      else if (user.age >= 36 && user.age <= 50) ageGroup = "36-50";
      else ageGroup = "50-plus";

      const workouts = await storage.getWorkoutsByInterests(user.interests, ageGroup);
      res.json(workouts);
    } catch (error) {
      res.status(500).json({ message: "Error fetching recommended workouts", error });
    }
  });

  app.get("/api/workouts/:id", async (req, res) => {
    try {
      const workout = await storage.getWorkout(req.params.id);
      if (!workout) {
        return res.status(404).json({ message: "Workout not found" });
      }
      res.json(workout);
    } catch (error) {
      res.status(500).json({ message: "Error fetching workout", error });
    }
  });

  // Workout session routes
  app.post("/api/workout-sessions", async (req, res) => {
    try {
      const sessionData = insertUserWorkoutSessionSchema.parse(req.body);
      const session = await storage.createWorkoutSession(sessionData);
      res.json(session);
    } catch (error) {
      res.status(400).json({ message: "Invalid session data", error });
    }
  });

  app.get("/api/users/:userId/stats", async (req, res) => {
    try {
      const stats = await storage.getUserStats(req.params.userId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user stats", error });
    }
  });

  app.get("/api/users/:userId/sessions", async (req, res) => {
    try {
      const sessions = await storage.getUserWorkoutSessions(req.params.userId);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Error fetching user sessions", error });
    }
  });

  // Meal plan routes
  app.get("/api/meal-plans/:type", async (req, res) => {
    try {
      const mealPlans = await storage.getMealPlansByType(req.params.type);
      res.json(mealPlans);
    } catch (error) {
      res.status(500).json({ message: "Error fetching meal plans", error });
    }
  });

  app.get("/api/meal-plans/daily/all", async (req, res) => {
    try {
      const breakfast = await storage.getMealPlansByType("breakfast");
      const lunch = await storage.getMealPlansByType("lunch");
      const dinner = await storage.getMealPlansByType("dinner");
      const snacks = await storage.getMealPlansByType("snack");

      res.json({
        breakfast: breakfast[0] || null,
        lunch: lunch[0] || null,
        dinner: dinner[0] || null,
        snacks: snacks[0] || null,
      });
    } catch (error) {
      res.status(500).json({ message: "Error fetching daily meal plans", error });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
