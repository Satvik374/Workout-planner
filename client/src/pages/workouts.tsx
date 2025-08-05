import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap, Play } from "lucide-react";
import { type Workout } from "@shared/schema";

interface WorkoutsTabProps {
  userId: string;
  onStartWorkout: (workout: Workout) => void;
}

export default function WorkoutsTab({ userId, onStartWorkout }: WorkoutsTabProps) {
  const { data: recommendedWorkouts, isLoading } = useQuery<Workout[]>({
    queryKey: ["/api/workouts/recommended", userId],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pb-20 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[--primary] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[--apple-secondary]">Loading workouts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold">Workouts</h1>
          <p className="text-[--apple-secondary]">Choose your workout</p>
        </div>

        <div className="p-6 space-y-4">
          {recommendedWorkouts && recommendedWorkouts.length > 0 ? (
            recommendedWorkouts.map((workout) => (
              <Card key={workout.id} className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{workout.name}</h3>
                      <p className="text-[--apple-secondary] text-sm mb-2">{workout.description}</p>
                      <div className="flex items-center gap-4 text-sm text-[--apple-secondary]">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {workout.duration} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4" />
                          {workout.difficulty}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative mb-4 rounded-xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=200" 
                      alt={workout.name}
                      className="w-full h-32 object-cover" 
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <Button
                        size="lg"
                        className="bg-white bg-opacity-90 text-[--primary] w-12 h-12 rounded-full hover:scale-105 transition-all"
                        onClick={() => onStartWorkout(workout)}
                      >
                        <Play className="w-5 h-5 ml-0.5" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {workout.interests.map((interest) => (
                      <span 
                        key={interest}
                        className="bg-[--lavender] text-[--primary] px-2 py-1 rounded-full text-xs font-medium"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full py-3 rounded-xl font-semibold scale-hover transition-all"
                    onClick={() => onStartWorkout(workout)}
                  >
                    Start Workout
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="font-semibold text-lg mb-2">No Workouts Available</h3>
              <p className="text-[--apple-secondary]">
                Complete your profile setup to get personalized workout recommendations.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
