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
  { id: "lose-weight", emoji: "🔥", title: "Lose weight", description: "Burn fat and get lean" },
  { id: "get-fitter", emoji: "⭐", title: "Get fitter", description: "Tone up and feel healthy" },
  { id: "gain-muscle", emoji: "💪", title: "Gain muscle", description: "Build mass and strength" }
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

  const handleAgeBackspace = () => {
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
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto">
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
              <div className="text-center mb-8">
                <div className="text-sm text-gray-500 mb-2">Step 1 of 5</div>
                <h1 className="text-2xl font-semibold text-black mb-2">What's your goal?</h1>
              </div>
              
              <div className="space-y-4">
                {goals.map((goal) => (
                  <div 
                    key={goal.id}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                      userData.goal === goal.id 
                        ? 'border-purple-500 bg-purple-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setUserData({ ...userData, goal: goal.id as Goal })}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-black mb-1">{goal.title}</h3>
                        <p className="text-gray-500 text-sm">{goal.description}</p>
                      </div>
                      <div className="text-2xl ml-4">{goal.emoji}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={nextStep}
                disabled={!userData.goal}
                className={`w-full rounded-2xl h-14 text-lg font-semibold transition-all ${
                  userData.goal 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next step
              </button>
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
              <div className="text-center mb-12">
                <div className="text-sm text-gray-500 mb-2">Step 2 of 5</div>
                <h1 className="text-2xl font-semibold text-black mb-8">How old are you?</h1>
                
                <div className="text-7xl font-light mb-4">
                  <span className={ageInput ? "text-black" : "text-gray-400"}>
                    {ageInput || "27"}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mb-8">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                  <button
                    key={digit}
                    className="h-14 text-xl font-normal rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                    onClick={() => handleAgeDigit(digit.toString())}
                  >
                    <span className="text-black">{digit}</span>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {digit === 1 && ""}
                      {digit === 2 && "ABC"}
                      {digit === 3 && "DEF"}
                      {digit === 4 && "GHI"}
                      {digit === 5 && "JKL"}
                      {digit === 6 && "MNO"}
                      {digit === 7 && "PQRS"}
                      {digit === 8 && "TUV"}
                      {digit === 9 && "WXYZ"}
                    </div>
                  </button>
                ))}
                <div className="col-span-3 grid grid-cols-2 gap-3">
                  <button
                    className="h-14 text-xl font-normal rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                    onClick={() => handleAgeDigit("0")}
                  >
                    <span className="text-black">0</span>
                  </button>
                  <button
                    className="h-14 text-xl font-normal rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                    onClick={handleAgeBackspace}
                  >
                    ⌫
                  </button>
                </div>
              </div>
              
              <button 
                onClick={handleAgeDone}
                disabled={!ageInput}
                className={`w-full rounded-2xl h-14 text-lg font-semibold transition-all ${
                  ageInput 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next step
              </button>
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
              <div className="text-center mb-8">
                <div className="text-sm text-gray-500 mb-2">Step 3 of 5</div>
                <h1 className="text-2xl font-semibold text-black mb-2">Your fitness level?</h1>
                <p className="text-gray-500 text-sm">Be honest - we'll adjust accordingly</p>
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
              
              <button 
                onClick={nextStep}
                disabled={!userData.level}
                className={`w-full rounded-2xl h-14 text-lg font-semibold transition-all ${
                  userData.level 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next step
              </button>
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
              <div className="text-center mb-8">
                <div className="text-sm text-gray-500 mb-2">Step 4 of 5</div>
                <h1 className="text-2xl font-semibold text-black mb-2">What interests you?</h1>
                <p className="text-gray-500 text-sm">Select all that apply</p>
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
              
              <button 
                onClick={nextStep}
                disabled={userData.interests.length === 0}
                className={`w-full rounded-2xl h-14 text-lg font-semibold transition-all ${
                  userData.interests.length > 0 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next step
              </button>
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
              <div className="text-center mb-8">
                <div className="text-sm text-gray-500 mb-2">Step 5 of 5</div>
                <h1 className="text-2xl font-semibold text-black mb-2">How many days per week?</h1>
                <p className="text-gray-500 text-sm">Choose what works for your schedule</p>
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
              
              <button 
                onClick={startJourney}
                disabled={!userData.weeklyDays}
                className={`w-full rounded-2xl h-14 text-lg font-semibold transition-all ${
                  userData.weeklyDays 
                    ? 'bg-purple-600 hover:bg-purple-700 text-white' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Start My Journey
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
