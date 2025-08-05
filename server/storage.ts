import { type User, type InsertUser, type Workout, type InsertWorkout, type UserWorkoutSession, type InsertUserWorkoutSession, type MealPlan, type InsertMealPlan, type Exercise } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Workout operations
  getWorkout(id: string): Promise<Workout | undefined>;
  getWorkoutsByAgeGroup(ageGroup: string): Promise<Workout[]>;
  getWorkoutsByInterests(interests: string[], ageGroup: string): Promise<Workout[]>;
  createWorkout(workout: InsertWorkout): Promise<Workout>;

  // User workout session operations
  createWorkoutSession(session: InsertUserWorkoutSession): Promise<UserWorkoutSession>;
  getUserWorkoutSessions(userId: string): Promise<UserWorkoutSession[]>;
  getUserStats(userId: string): Promise<{
    totalWorkouts: number;
    totalCalories: number;
    totalMinutes: number;
    currentStreak: number;
  }>;

  // Meal plan operations
  getMealPlan(id: string): Promise<MealPlan | undefined>;
  getMealPlansByType(mealType: string): Promise<MealPlan[]>;
  createMealPlan(mealPlan: InsertMealPlan): Promise<MealPlan>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private workouts: Map<string, Workout>;
  private userWorkoutSessions: Map<string, UserWorkoutSession>;
  private mealPlans: Map<string, MealPlan>;

  constructor() {
    this.users = new Map();
    this.workouts = new Map();
    this.userWorkoutSessions = new Map();
    this.mealPlans = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed workout data
    const workouts: Workout[] = [
      {
        id: randomUUID(),
        name: "Full Body HIIT",
        description: "High-intensity interval training for maximum calorie burn",
        duration: 35,
        difficulty: "intermediate",
        category: "hiit",
        ageGroup: "20-35",
        interests: ["hiit", "cardio", "strength"],
        exercises: [
          {
            id: "1",
            name: "Push-ups",
            description: "Keep your core tight and maintain proper form",
            duration: 45,
            reps: 15,
            sets: 3,
            restTime: 15,
          },
          {
            id: "2",
            name: "Mountain Climbers",
            description: "Fast-paced cardio movement",
            duration: 30,
            reps: 20,
            sets: 3,
            restTime: 15,
          },
          {
            id: "3",
            name: "Burpees",
            description: "Full body explosive movement",
            duration: 45,
            reps: 10,
            sets: 3,
            restTime: 20,
          },
        ],
      },
      {
        id: randomUUID(),
        name: "Beginner Strength",
        description: "Basic strength training for beginners",
        duration: 25,
        difficulty: "beginner",
        category: "strength",
        ageGroup: "20-35",
        interests: ["strength", "muscle"],
        exercises: [
          {
            id: "1",
            name: "Bodyweight Squats",
            description: "Basic squatting movement",
            duration: 60,
            reps: 12,
            sets: 3,
            restTime: 30,
          },
          {
            id: "2",
            name: "Wall Push-ups",
            description: "Modified push-ups against the wall",
            duration: 45,
            reps: 10,
            sets: 3,
            restTime: 30,
          },
        ],
      },
    ];

    workouts.forEach(workout => this.workouts.set(workout.id, workout));

    // Seed meal plans
    const mealPlans: MealPlan[] = [
      {
        id: randomUUID(),
        name: "Protein Oatmeal Bowl",
        description: "High-protein breakfast with oats and berries",
        calories: 420,
        protein: 25,
        carbs: 45,
        fats: 12,
        mealType: "breakfast",
        ingredients: ["Oats", "Protein powder", "Berries", "Almond milk", "Honey"],
        instructions: "Cook oats with almond milk, add protein powder and top with berries and honey.",
      },
      {
        id: randomUUID(),
        name: "Grilled Chicken Salad",
        description: "Fresh salad with grilled chicken breast",
        calories: 520,
        protein: 35,
        carbs: 25,
        fats: 28,
        mealType: "lunch",
        ingredients: ["Chicken breast", "Mixed greens", "Tomatoes", "Cucumber", "Olive oil", "Lemon"],
        instructions: "Grill chicken, prepare salad with vegetables, dress with olive oil and lemon.",
      },
      {
        id: randomUUID(),
        name: "Baked Salmon & Quinoa",
        description: "Omega-3 rich salmon with quinoa and vegetables",
        calories: 580,
        protein: 40,
        carbs: 35,
        fats: 25,
        mealType: "dinner",
        ingredients: ["Salmon fillet", "Quinoa", "Broccoli", "Sweet potato", "Olive oil"],
        instructions: "Bake salmon with vegetables, serve over cooked quinoa.",
      },
      {
        id: randomUUID(),
        name: "Mixed Nuts & Apple",
        description: "Healthy snack with protein and fiber",
        calories: 280,
        protein: 8,
        carbs: 25,
        fats: 18,
        mealType: "snack",
        ingredients: ["Mixed nuts", "Apple", "Cinnamon"],
        instructions: "Slice apple and serve with mixed nuts, sprinkle with cinnamon.",
      },
    ];

    mealPlans.forEach(meal => this.mealPlans.set(meal.id, meal));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getWorkout(id: string): Promise<Workout | undefined> {
    return this.workouts.get(id);
  }

  async getWorkoutsByAgeGroup(ageGroup: string): Promise<Workout[]> {
    return Array.from(this.workouts.values()).filter(workout => workout.ageGroup === ageGroup);
  }

  async getWorkoutsByInterests(interests: string[], ageGroup: string): Promise<Workout[]> {
    return Array.from(this.workouts.values()).filter(workout => 
      workout.ageGroup === ageGroup && 
      workout.interests.some(interest => interests.includes(interest))
    );
  }

  async createWorkout(insertWorkout: InsertWorkout): Promise<Workout> {
    const id = randomUUID();
    const workout: Workout = { ...insertWorkout, id };
    this.workouts.set(id, workout);
    return workout;
  }

  async createWorkoutSession(insertSession: InsertUserWorkoutSession): Promise<UserWorkoutSession> {
    const id = randomUUID();
    const session: UserWorkoutSession = { 
      ...insertSession, 
      id,
      completedAt: new Date(),
    };
    this.userWorkoutSessions.set(id, session);
    return session;
  }

  async getUserWorkoutSessions(userId: string): Promise<UserWorkoutSession[]> {
    return Array.from(this.userWorkoutSessions.values()).filter(session => session.userId === userId);
  }

  async getUserStats(userId: string): Promise<{
    totalWorkouts: number;
    totalCalories: number;
    totalMinutes: number;
    currentStreak: number;
  }> {
    const sessions = await this.getUserWorkoutSessions(userId);
    
    return {
      totalWorkouts: sessions.length,
      totalCalories: sessions.reduce((sum, session) => sum + session.caloriesBurned, 0),
      totalMinutes: sessions.reduce((sum, session) => sum + session.duration, 0),
      currentStreak: 7, // Mock streak for now
    };
  }

  async getMealPlan(id: string): Promise<MealPlan | undefined> {
    return this.mealPlans.get(id);
  }

  async getMealPlansByType(mealType: string): Promise<MealPlan[]> {
    return Array.from(this.mealPlans.values()).filter(meal => meal.mealType === mealType);
  }

  async createMealPlan(insertMealPlan: InsertMealPlan): Promise<MealPlan> {
    const id = randomUUID();
    const mealPlan: MealPlan = { ...insertMealPlan, id };
    this.mealPlans.set(id, mealPlan);
    return mealPlan;
  }
}

export const storage = new MemStorage();
