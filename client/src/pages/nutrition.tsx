import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { type MealPlan } from "@shared/schema";

export default function NutritionTab() {
  const { data: dailyMeals } = useQuery<{
    breakfast: MealPlan | null;
    lunch: MealPlan | null;
    dinner: MealPlan | null;
    snacks: MealPlan | null;
  }>({
    queryKey: ["/api/meal-plans/daily/all"],
  });

  const totalCalories = dailyMeals
    ? (dailyMeals.breakfast?.calories || 0) +
      (dailyMeals.lunch?.calories || 0) +
      (dailyMeals.dinner?.calories || 0) +
      (dailyMeals.snacks?.calories || 0)
    : 1800;

  const totalProtein = dailyMeals
    ? (dailyMeals.breakfast?.protein || 0) +
      (dailyMeals.lunch?.protein || 0) +
      (dailyMeals.dinner?.protein || 0) +
      (dailyMeals.snacks?.protein || 0)
    : 120;

  const totalCarbs = dailyMeals
    ? (dailyMeals.breakfast?.carbs || 0) +
      (dailyMeals.lunch?.carbs || 0) +
      (dailyMeals.dinner?.carbs || 0) +
      (dailyMeals.snacks?.carbs || 0)
    : 180;

  const totalFats = dailyMeals
    ? (dailyMeals.breakfast?.fats || 0) +
      (dailyMeals.lunch?.fats || 0) +
      (dailyMeals.dinner?.fats || 0) +
      (dailyMeals.snacks?.fats || 0)
    : 65;

  const mealImages = {
    breakfast: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150",
    lunch: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150",
    dinner: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150",
    snacks: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=150"
  };

  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold">Nutrition</h1>
          <p className="text-[--apple-secondary]">Your personalized meal plan</p>
        </div>

        {/* Daily Macros */}
        <div className="p-6">
          <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)] mb-6">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Today's Macros</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600 font-semibold">P</span>
                  </div>
                  <div className="text-lg font-bold">{totalProtein}g</div>
                  <div className="text-[--apple-secondary] text-sm">Protein</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-semibold">C</span>
                  </div>
                  <div className="text-lg font-bold">{totalCarbs}g</div>
                  <div className="text-[--apple-secondary] text-sm">Carbs</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-yellow-600 font-semibold">F</span>
                  </div>
                  <div className="text-lg font-bold">{totalFats}g</div>
                  <div className="text-[--apple-secondary] text-sm">Fats</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Meal Cards */}
          <div className="space-y-4">
            {[
              { key: 'breakfast' as const, label: 'Breakfast' },
              { key: 'lunch' as const, label: 'Lunch' },
              { key: 'dinner' as const, label: 'Dinner' },
              { key: 'snacks' as const, label: 'Snacks' }
            ].map(({ key, label }) => {
              const meal = dailyMeals?.[key];
              
              return (
                <Card key={key} className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <img 
                        src={mealImages[key]} 
                        alt={`${label} meal`}
                        className="w-16 h-16 rounded-xl object-cover" 
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">
                          {meal?.name || `${label} Meal`}
                        </h3>
                        <p className="text-[--apple-secondary] text-sm">
                          {meal?.calories || 400} calories
                        </p>
                      </div>
                      <button className="text-[--primary] scale-hover transition-all">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
