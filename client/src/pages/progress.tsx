import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { type UserWorkoutSession } from "@shared/schema";

interface ProgressTabProps {
  userId: string;
}

export default function ProgressTab({ userId }: ProgressTabProps) {
  const { data: userStats } = useQuery({
    queryKey: ["/api/users", userId, "stats"],
  });

  const { data: sessions } = useQuery<UserWorkoutSession[]>({
    queryKey: ["/api/users", userId, "sessions"],
  });

  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold">Progress</h1>
          <p className="text-[--apple-secondary]">Track your fitness journey</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[--primary] mb-1">
                  {userStats?.totalWorkouts || 0}
                </div>
                <div className="text-[--apple-secondary] text-sm">Total Workouts</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[--primary] mb-1">
                  {userStats?.currentStreak || 0}
                </div>
                <div className="text-[--apple-secondary] text-sm">Day Streak</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[--primary] mb-1">
                  {userStats?.totalCalories || 0}
                </div>
                <div className="text-[--apple-secondary] text-sm">Calories Burned</div>
              </CardContent>
            </Card>
            
            <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-[--primary] mb-1">
                  {userStats?.totalMinutes || 0}
                </div>
                <div className="text-[--apple-secondary] text-sm">Active Minutes</div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              {sessions && sessions.length > 0 ? (
                <div className="space-y-3">
                  {sessions.slice(0, 5).map((session) => (
                    <div key={session.id} className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">Workout Completed</div>
                        <div className="text-[--apple-secondary] text-sm">
                          {new Date(session.completedAt!).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{session.caloriesBurned} cal</div>
                        <div className="text-[--apple-secondary] text-sm">{session.duration} min</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-[--apple-secondary]">
                    Complete your first workout to see your progress here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
