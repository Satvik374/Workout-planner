import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TabNavigation from "@/components/tab-navigation";
import WorkoutPlayer from "@/components/workout-player";
import CompletionScreen from "@/components/completion-screen";
import NutritionTab from "./nutrition";
import ProgressTab from "./progress";
import SettingsTab from "./settings";
import WorkoutsTab from "./workouts";
import { type User, type Workout } from "@shared/schema";
import { Play, Zap, Apple } from "lucide-react";

interface DashboardProps {
  userId: string;
}

export default function Dashboard({ userId }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showWorkoutPlayer, setShowWorkoutPlayer] = useState(false);
  const [showCompletionScreen, setShowCompletionScreen] = useState(false);
  const [currentWorkout, setCurrentWorkout] = useState<Workout | null>(null);

  const { data: user } = useQuery<User>({
    queryKey: ["/api/users", userId],
  });

  const { data: recommendedWorkouts } = useQuery<Workout[]>({
    queryKey: ["/api/workouts/recommended", userId],
    enabled: !!user,
  });

  const { data: userStats } = useQuery({
    queryKey: ["/api/users", userId, "stats"],
  });

  const todaysWorkout = recommendedWorkouts?.[0];

  const startWorkout = (workout: Workout) => {
    setCurrentWorkout(workout);
    setShowWorkoutPlayer(true);
  };

  const onWorkoutComplete = () => {
    setShowWorkoutPlayer(false);
    setShowCompletionScreen(true);
  };

  const onCompletionClose = () => {
    setShowCompletionScreen(false);
    setCurrentWorkout(null);
  };

  if (showWorkoutPlayer && currentWorkout) {
    return (
      <WorkoutPlayer
        workout={currentWorkout}
        userId={userId}
        onComplete={onWorkoutComplete}
        onClose={() => setShowWorkoutPlayer(false)}
      />
    );
  }

  if (showCompletionScreen) {
    return (
      <CompletionScreen
        workout={currentWorkout}
        onClose={onCompletionClose}
      />
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "workouts":
        return <WorkoutsTab userId={userId} onStartWorkout={startWorkout} />;
      case "nutrition":
        return <NutritionTab />;
      case "progress":
        return <ProgressTab userId={userId} />;
      case "settings":
        return <SettingsTab user={user} />;
      default:
        return (
          <div className="min-h-screen pb-20 bg-white">
            {/* Header */}
            <div className="bg-gradient-to-br from-[--primary] to-purple-600 text-white p-6 rounded-b-3xl">
              <div className="max-w-md mx-auto">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h1 className="text-2xl font-bold">Good morning, {user?.name || 'Alex'}!</h1>
                    <p className="opacity-90">Ready for today's workout?</p>
                  </div>
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold">
                      {user?.name?.charAt(0) || 'A'}
                    </span>
                  </div>
                </div>
                
                {/* Today's Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{userStats?.totalCalories || 324}</div>
                    <div className="text-sm opacity-90">Calories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{userStats?.totalMinutes || 28}</div>
                    <div className="text-sm opacity-90">Minutes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{userStats?.currentStreak || 7}</div>
                    <div className="text-sm opacity-90">Day Streak</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-md mx-auto p-6 space-y-6">
              {/* Today's Workout Card */}
              {todaysWorkout && (
                <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-semibold">Today's Workout</h2>
                      <span className="text-[--primary] bg-[--lavender] px-3 py-1 rounded-full text-sm font-medium">
                        {todaysWorkout.duration} min
                      </span>
                    </div>
                    
                    {/* Workout Image */}
                    <div className="relative mb-4 rounded-xl overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                        alt="Workout exercise"
                        className="w-full h-40 object-cover" 
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                        <Button
                          size="lg"
                          className="bg-white bg-opacity-90 text-[--primary] w-16 h-16 rounded-full hover:scale-105 transition-all"
                          onClick={() => startWorkout(todaysWorkout)}
                        >
                          <Play className="w-6 h-6 ml-1" />
                        </Button>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2">{todaysWorkout.name}</h3>
                    <p className="text-[--apple-secondary] mb-4">{todaysWorkout.description}</p>
                    
                    <Button 
                      className="w-full py-3 rounded-xl font-semibold scale-hover transition-all"
                      onClick={() => startWorkout(todaysWorkout)}
                    >
                      Start Workout
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Progress Ring */}
              <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Weekly Progress</h2>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-[--primary] mb-1">4/5</div>
                      <div className="text-[--apple-secondary]">Workouts completed</div>
                    </div>
                    <div className="relative w-20 h-20">
                      <svg className="progress-ring w-20 h-20" viewBox="0 0 36 36">
                        <path 
                          className="text-[--apple-gray] stroke-current" 
                          strokeWidth="3" 
                          fill="none" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path 
                          className="text-[--primary] stroke-current" 
                          strokeWidth="3" 
                          fill="none" 
                          strokeDasharray="80, 100" 
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-semibold text-[--primary]">80%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)] cursor-pointer scale-hover transition-all">
                  <CardContent className="p-4 text-center">
                    <Zap className="w-8 h-8 mx-auto mb-2 text-[--primary]" />
                    <div className="font-semibold">Quick Workout</div>
                    <div className="text-[--apple-secondary] text-sm">10 min</div>
                  </CardContent>
                </Card>
                <Card 
                  className="shadow-[0_2px_12px_rgba(0,0,0,0.08)] cursor-pointer scale-hover transition-all"
                  onClick={() => setActiveTab("nutrition")}
                >
                  <CardContent className="p-4 text-center">
                    <Apple className="w-8 h-8 mx-auto mb-2 text-[--primary]" />
                    <div className="font-semibold">Meal Plan</div>
                    <div className="text-[--apple-secondary] text-sm">Today's menu</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {renderTabContent()}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
