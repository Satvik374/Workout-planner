import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Pause, Play, SkipForward } from "lucide-react";
import { type Workout, type Exercise } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface WorkoutPlayerProps {
  workout: Workout;
  userId: string;
  onComplete: () => void;
  onClose: () => void;
}

export default function WorkoutPlayer({ workout, userId, onComplete, onClose }: WorkoutPlayerProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentExercise = workout.exercises[currentExerciseIndex];

  useEffect(() => {
    if (currentExercise) {
      setTimeRemaining(currentExercise.duration);
      setIsPlaying(true);
      setIsPaused(false);
    }
  }, [currentExercise]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && !isPaused && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            nextExercise();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isPlaying, isPaused, timeRemaining]);

  const nextExercise = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
    } else {
      completeWorkout();
    }
  };

  const completeWorkout = async () => {
    try {
      await apiRequest("POST", "/api/workout-sessions", {
        userId,
        workoutId: workout.id,
        duration: workout.duration,
        caloriesBurned: Math.floor(workout.duration * 8), // Rough calculation
        exercises: workout.exercises.map(ex => ({
          ...ex,
          completedAt: new Date().toISOString(),
          actualDuration: ex.duration,
        })),
      });
      onComplete();
    } catch (error) {
      console.error("Failed to save workout session:", error);
      onComplete(); // Still show completion screen
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  const progress = currentExercise ? ((currentExercise.duration - timeRemaining) / currentExercise.duration) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-100">
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
        <h1 className="font-semibold">{workout.name}</h1>
        <div className="text-[--apple-secondary] text-sm">
          {currentExerciseIndex + 1}/{workout.exercises.length}
        </div>
      </div>

      {/* Exercise Content */}
      <div className="flex-1 p-6 max-w-md mx-auto w-full flex flex-col justify-center">
        {/* Exercise Image */}
        <div className="relative mb-6 rounded-2xl overflow-hidden bg-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
            alt="Exercise demonstration"
            className="w-full h-64 object-cover" 
          />
          <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
            {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
          </div>
        </div>

        {/* Exercise Info */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">{currentExercise?.name}</h2>
          <p className="text-[--apple-secondary]">{currentExercise?.description}</p>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="progress-ring w-32 h-32" viewBox="0 0 36 36">
              <path 
                className="text-[--apple-gray] stroke-current" 
                strokeWidth="2" 
                fill="none" 
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path 
                className="text-[--primary] stroke-current" 
                strokeWidth="2" 
                fill="none" 
                strokeDasharray={`${progress}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-3xl font-bold text-[--primary]">{timeRemaining}</span>
            </div>
          </div>
          <div className="text-[--apple-secondary]">seconds remaining</div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 border-t border-gray-100">
        <div className="max-w-md mx-auto flex gap-4">
          <Button 
            variant="secondary" 
            className="flex-1 py-4 rounded-xl font-semibold scale-hover transition-all"
            onClick={togglePause}
          >
            {isPaused ? <Play className="w-4 h-4 mr-2" /> : <Pause className="w-4 h-4 mr-2" />}
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
          <Button 
            className="flex-1 py-4 rounded-xl font-semibold scale-hover transition-all"
            onClick={nextExercise}
          >
            Next <SkipForward className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
