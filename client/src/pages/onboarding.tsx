import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface OnboardingProps {
  onComplete: (userId: string) => void;
}

type Goal = "lose-weight" | "get-fitter" | "gain-muscle";
type Level = "beginner" | "intermediate" | "advanced";

const goals = [
  { id: "lose-weight", emoji: "🔥", title: "Lose Weight", description: "Burn calories and shed pounds" },
  { id: "get-fitter", emoji: "⭐", title: "Get Fitter", description: "Improve overall health and stamina" },
  { id: "gain-muscle", emoji: "💪", title: "Gain Muscle", description: "Build strength and muscle mass" }
];

const levels = [
  { id: "beginner", emoji: "🌱", title: "Beginner", description: "New to fitness or getting back into it" },
  { id: "intermediate", emoji: "💪", title: "Intermediate", description: "Regular exercise, ready for challenges" },
  { id: "advanced", emoji: "🚀", title: "Advanced", description: "Experienced athlete, bring it on!" }
];

const interests = [
  { id: "abs", emoji: "💪", label: "Abs" },
  { id: "calisthenics", emoji: "🤸", label: "Calisthenics" },
  { id: "cardio", emoji: "🏃", label: "Cardio" },
  { id: "yoga", emoji: "🧘", label: "Yoga" },
  { id: "strength", emoji: "🏋️", label: "Strength" },
  { id: "hiit", emoji: "🔥", label: "HIIT" }
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState({
    name: "Alex Johnson",
    email: "alex@email.com",
    goal: null as Goal | null,
    age: 25,
    level: null as Level | null,
    interests: [] as string[],
    weeklyDays: null as number | null
  });
  const [ageInput, setAgeInput] = useState("");
  const { toast } = useToast();

  // Clear any existing progress when onboarding starts
  useEffect(() => {
    localStorage.clear();
  }, []);

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleAgeDigit = (digit: string) => {
    if (ageInput.length < 3) { // Allow up to 3 digits for ages like 100+
      setAgeInput(ageInput + digit);
    }
  };

  const handleAgeClear = () => {
    if (ageInput.length > 0) {
      setAgeInput(ageInput.slice(0, -1));
    }
  };

  const handleAgeDone = () => {
    const age = ageInput ? parseInt(ageInput) : 25;
    if (age && age >= 10 && age <= 120) { // Reasonable age range
      setUserData({ ...userData, age });
      nextStep();
    }
  };

  const toggleInterest = (interest: string) => {
    const newInterests = userData.interests.includes(interest)
      ? userData.interests.filter(i => i !== interest)
      : [...userData.interests, interest];
    setUserData({ ...userData, interests: newInterests });
  };

  const startJourney = async () => {
    try {
      const response = await apiRequest("POST", "/api/users", userData);
      const user = await response.json();
      localStorage.setItem('currentUserId', user.id);
      onComplete(user.id);
      toast({
        title: "Welcome to FitFlow!",
        description: "Your personalized workout plan is ready.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create your profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const slideVariants = {
    enter: { x: "100%", opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[--apple-text] mb-3">What's your goal?</h1>
                <p className="text-[--apple-secondary] text-lg">Choose your main fitness objective</p>
              </div>
              
              <div className="space-y-4">
                {goals.map((goal) => (
                  <Card 
                    key={goal.id}
                    className={`cursor-pointer transition-all hover:shadow-lg scale-hover ${
                      userData.goal === goal.id ? 'border-[--primary] bg-[--lavender]' : 'border-gray-100'
                    }`}
                    onClick={() => setUserData({ ...userData, goal: goal.id as Goal })}
                  >
                    <CardContent className="p-6">
                      <div className="text-4xl mb-3">{goal.emoji}</div>
                      <h3 className="text-xl font-semibold mb-2">{goal.title}</h3>
                      <p className="text-[--apple-secondary]">{goal.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Button 
                className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all"
                disabled={!userData.goal}
                onClick={nextStep}
              >
                Continue
              </Button>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[--apple-text] mb-3">How old are you?</h1>
                <p className="text-[--apple-secondary] text-lg">This helps us personalize your plan</p>
              </div>
              
              <div className="text-center">
                <div className="text-6xl font-bold text-[--primary] mb-4">
                  {ageInput || "25"}
                </div>
                <p className="text-[--apple-secondary]">years old</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <Button
                    key={digit}
                    variant="secondary"
                    className="py-4 rounded-xl font-semibold text-xl scale-hover transition-all"
                    onClick={() => handleAgeDigit(digit.toString())}
                  >
                    {digit}
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  className="py-4 rounded-xl font-semibold text-xl scale-hover transition-all"
                  onClick={handleAgeClear}
                >
                  ⌫
                </Button>
                <Button
                  variant="secondary"
                  className="py-4 rounded-xl font-semibold text-xl scale-hover transition-all"
                  onClick={() => handleAgeDigit("0")}
                >
                  0
                </Button>
                <Button
                  className="py-4 rounded-xl font-semibold text-xl scale-hover transition-all"
                  onClick={handleAgeDone}
                >
                  ✓
                </Button>
              </div>
              
              <Button 
                className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all"
                onClick={nextStep}
              >
                Next Step
              </Button>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[--apple-text] mb-3">Your fitness level?</h1>
                <p className="text-[--apple-secondary] text-lg">Be honest - we'll adjust accordingly</p>
              </div>
              
              <div className="space-y-4">
                {levels.map((level) => (
                  <Card 
                    key={level.id}
                    className={`cursor-pointer transition-all hover:shadow-lg scale-hover ${
                      userData.level === level.id ? 'border-[--primary] bg-[--lavender]' : 'border-gray-100'
                    }`}
                    onClick={() => setUserData({ ...userData, level: level.id as Level })}
                  >
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{level.emoji} {level.title}</h3>
                      <p className="text-[--apple-secondary]">{level.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Button 
                className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all"
                disabled={!userData.level}
                onClick={nextStep}
              >
                Continue
              </Button>
            </motion.div>
          )}

          {currentStep === 4 && (
            <motion.div
              key="step4"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[--apple-text] mb-3">What interests you?</h1>
                <p className="text-[--apple-secondary] text-lg">Select all that apply</p>
              </div>
              
              <div className="flex flex-wrap gap-3 justify-center">
                {interests.map((interest) => (
                  <Button
                    key={interest.id}
                    variant={userData.interests.includes(interest.id) ? "default" : "secondary"}
                    className="px-4 py-3 rounded-full font-medium scale-hover transition-all"
                    onClick={() => toggleInterest(interest.id)}
                  >
                    {interest.emoji} {interest.label}
                  </Button>
                ))}
              </div>
              
              <Button 
                className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all"
                disabled={userData.interests.length === 0}
                onClick={nextStep}
              >
                Continue
              </Button>
            </motion.div>
          )}

          {currentStep === 5 && (
            <motion.div
              key="step5"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-3xl font-bold text-[--apple-text] mb-3">How many days per week?</h1>
                <p className="text-[--apple-secondary] text-lg">Choose what works for your schedule</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {[
                  { days: 2, label: "Light" },
                  { days: 3, label: "Moderate" },
                  { days: 4, label: "Active" },
                  { days: 5, label: "Committed" },
                  { days: 6, label: "Dedicated" },
                  { days: 7, label: "Daily" }
                ].map((option) => (
                  <Card 
                    key={option.days}
                    className={`cursor-pointer transition-all hover:shadow-lg scale-hover text-center ${
                      userData.weeklyDays === option.days ? 'border-[--primary] bg-[--lavender]' : 'border-gray-100'
                    }`}
                    onClick={() => setUserData({ ...userData, weeklyDays: option.days })}
                  >
                    <CardContent className="p-6">
                      <div className="text-2xl font-bold text-[--primary] mb-2">{option.days}</div>
                      <p className="text-[--apple-secondary] text-sm">{option.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <Button 
                className="w-full py-4 rounded-xl font-semibold text-lg scale-hover transition-all"
                disabled={!userData.weeklyDays}
                onClick={startJourney}
              >
                Start My Journey
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
