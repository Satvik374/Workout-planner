import { type MealPlan } from "@shared/schema";

export const getMealPlansByGoal = (goal: string): Record<string, MealPlan[]> => {
  const baseMeals = {
    breakfast: [
      {
        id: "breakfast-1",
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
        id: "breakfast-2",
        name: "Greek Yogurt Parfait",
        description: "Protein-rich yogurt with granola and fruit",
        calories: 380,
        protein: 20,
        carbs: 40,
        fats: 15,
        mealType: "breakfast",
        ingredients: ["Greek yogurt", "Granola", "Mixed berries", "Honey"],
        instructions: "Layer yogurt with granola and berries, drizzle with honey.",
      },
    ],
    lunch: [
      {
        id: "lunch-1",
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
    ],
    dinner: [
      {
        id: "dinner-1",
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
    ],
    snack: [
      {
        id: "snack-1",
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
    ],
  };

  // Adjust portions based on goal
  if (goal === "lose-weight") {
    // Reduce calories by 15%
    Object.values(baseMeals).flat().forEach(meal => {
      meal.calories = Math.floor(meal.calories * 0.85);
    });
  } else if (goal === "gain-muscle") {
    // Increase calories and protein by 20%
    Object.values(baseMeals).flat().forEach(meal => {
      meal.calories = Math.floor(meal.calories * 1.2);
      meal.protein = Math.floor(meal.protein * 1.2);
    });
  }

  return baseMeals;
};

export const calculateDailyMacros = (goal: string, age: number, level: string): {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
} => {
  let baseCalories = 2000;
  
  // Adjust based on age
  if (age < 20) baseCalories = 2200;
  else if (age > 50) baseCalories = 1800;
  
  // Adjust based on goal
  if (goal === "lose-weight") baseCalories *= 0.85;
  else if (goal === "gain-muscle") baseCalories *= 1.15;
  
  // Adjust based on level
  if (level === "advanced") baseCalories *= 1.1;
  else if (level === "beginner") baseCalories *= 0.95;

  const protein = Math.floor(baseCalories * 0.25 / 4); // 25% protein
  const carbs = Math.floor(baseCalories * 0.45 / 4); // 45% carbs  
  const fats = Math.floor(baseCalories * 0.30 / 9); // 30% fats

  return {
    calories: Math.floor(baseCalories),
    protein,
    carbs,
    fats,
  };
};
