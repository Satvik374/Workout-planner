import { Button } from "@/components/ui/button";
import { type Workout } from "@shared/schema";
import { motion } from "framer-motion";

interface CompletionScreenProps {
  workout: Workout | null;
  onClose: () => void;
}

export default function CompletionScreen({ workout, onClose }: CompletionScreenProps) {
  const caloriesBurned = workout ? Math.floor(workout.duration * 8) : 324;
  const exerciseCount = workout?.exercises.length || 8;

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center p-8 max-w-md mx-auto">
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-6xl mb-6"
        >
          🎉
        </motion.div>
        
        <h1 className="text-3xl font-bold mb-4">Workout Complete!</h1>
        <p className="text-[--apple-secondary] text-lg mb-8">
          Great job! You burned{" "}
          <span className="font-semibold text-[--primary]">{caloriesBurned} calories</span>{" "}
          in{" "}
          <span className="font-semibold text-[--primary]">{workout?.duration || 35} minutes</span>
        </p>
        
        <div className="bg-[--lavender] rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[--primary]">{exerciseCount}</div>
              <div className="text-[--apple-secondary] text-sm">Exercises</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[--primary]">24</div>
              <div className="text-[--apple-secondary] text-sm">Sets</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[--primary]">{caloriesBurned}</div>
              <div className="text-[--apple-secondary] text-sm">Calories</div>
            </div>
          </div>
        </div>
        
        <Button 
          className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all mb-4"
          onClick={onClose}
        >
          Back to Dashboard
        </Button>
        <Button 
          variant="secondary"
          className="w-full py-4 rounded-xl font-semibold scale-hover transition-all"
        >
          Share Achievement
        </Button>
      </div>
    </div>
  );
}
