import { type Exercise } from "@shared/schema";

export const generateWorkoutPlan = (age: number, level: string, interests: string[], days: number) => {
  let ageGroup = "20-35";
  if (age < 20) ageGroup = "under-20";
  else if (age >= 20 && age <= 35) ageGroup = "20-35";
  else if (age >= 36 && age <= 50) ageGroup = "36-50";
  else ageGroup = "50-plus";

  // Age-based adjustments
  const ageAdjustments = {
    "under-20": {
      intensity: "high",
      recoveryDays: 1,
      hiitFrequency: 0.4,
      strengthFocus: 0.3,
    },
    "20-35": {
      intensity: "medium-high",
      recoveryDays: 1,
      hiitFrequency: 0.3,
      strengthFocus: 0.4,
    },
    "36-50": {
      intensity: "medium",
      recoveryDays: 2,
      hiitFrequency: 0.2,
      strengthFocus: 0.5,
    },
    "50-plus": {
      intensity: "low-medium",
      recoveryDays: 2,
      hiitFrequency: 0.1,
      strengthFocus: 0.3,
    },
  };

  const adjustments = ageAdjustments[ageGroup as keyof typeof ageAdjustments];
  
  return {
    ageGroup,
    recommendedDays: Math.min(days, 7 - adjustments.recoveryDays),
    intensity: adjustments.intensity,
    workoutTypes: interests.filter(interest => 
      adjustments.hiitFrequency > 0.2 || !interest.includes('hiit')
    ),
  };
};

export const getExercisesByCategory = (category: string): Exercise[] => {
  const exerciseDatabase: Record<string, Exercise[]> = {
    hiit: [
      {
        id: "hiit-1",
        name: "Burpees",
        description: "Full body explosive movement",
        duration: 45,
        reps: 10,
        sets: 3,
        restTime: 15,
      },
      {
        id: "hiit-2",
        name: "Mountain Climbers",
        description: "Fast-paced cardio movement",
        duration: 30,
        reps: 20,
        sets: 3,
        restTime: 15,
      },
    ],
    strength: [
      {
        id: "strength-1",
        name: "Push-ups",
        description: "Upper body strength exercise",
        duration: 60,
        reps: 15,
        sets: 3,
        restTime: 30,
      },
      {
        id: "strength-2",
        name: "Squats",
        description: "Lower body strength exercise",
        duration: 60,
        reps: 20,
        sets: 3,
        restTime: 30,
      },
    ],
    cardio: [
      {
        id: "cardio-1",
        name: "Jumping Jacks",
        description: "Full body cardio exercise",
        duration: 45,
        reps: 30,
        sets: 3,
        restTime: 15,
      },
    ],
    yoga: [
      {
        id: "yoga-1",
        name: "Downward Dog",
        description: "Classic yoga pose for flexibility",
        duration: 60,
        sets: 1,
        restTime: 10,
      },
    ],
  };

  return exerciseDatabase[category] || [];
};
