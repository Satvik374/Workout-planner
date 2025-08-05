import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ResetProgress from "@/components/reset-progress";
import NotFound from "@/pages/not-found";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import { useState, useEffect } from "react";

function Router() {
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  useEffect(() => {
    // Check if user has completed onboarding
    const userId = localStorage.getItem('currentUserId');
    setCurrentUser(userId);
  }, []);

  if (!currentUser) {
    return <Onboarding onComplete={setCurrentUser} />;
  }

  return (
    <Switch>
      <Route path="/" component={() => <Dashboard userId={currentUser} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ResetProgress />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
