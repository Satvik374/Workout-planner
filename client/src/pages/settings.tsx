import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Bell, BarChart3, Shield, Accessibility, HelpCircle, FileText } from "lucide-react";
import { type User } from "@shared/schema";

interface SettingsTabProps {
  user: User | undefined;
}

export default function SettingsTab({ user }: SettingsTabProps) {
  const settingsOptions = [
    { icon: Bell, label: "Notifications", description: "Manage workout reminders" },
    { icon: BarChart3, label: "Units & Metrics", description: "Choose measurement units" },
    { icon: Shield, label: "Privacy", description: "Data and privacy settings" },
    { icon: Accessibility, label: "Accessibility", description: "Customize for accessibility" },
  ];

  const supportOptions = [
    { icon: HelpCircle, label: "Help & Support", description: "Get help and contact us" },
    { icon: FileText, label: "Terms & Conditions", description: "Read our terms" },
  ];

  return (
    <div className="min-h-screen pb-20 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-[--apple-secondary]">Customize your experience</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Section */}
          <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-[--primary] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">
                    {user?.name?.split(' ').map(n => n[0]).join('') || 'AJ'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{user?.name || 'Alex Johnson'}</h3>
                  <p className="text-[--apple-secondary]">{user?.email || 'alex@email.com'}</p>
                </div>
              </div>
              <Button 
                variant="secondary"
                className="w-full py-3 rounded-xl font-medium scale-hover transition-all"
              >
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          {/* Settings Options */}
          <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)] divide-y divide-gray-100">
            {settingsOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.label}
                  className="w-full p-4 flex items-center justify-between scale-hover transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[--apple-secondary]" />
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-[--apple-secondary] text-sm">{option.description}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[--apple-secondary]" />
                </button>
              );
            })}
          </Card>

          {/* Support Section */}
          <Card className="shadow-[0_2px_12px_rgba(0,0,0,0.08)] divide-y divide-gray-100">
            {supportOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.label}
                  className="w-full p-4 flex items-center justify-between scale-hover transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[--apple-secondary]" />
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-[--apple-secondary] text-sm">{option.description}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[--apple-secondary]" />
                </button>
              );
            })}
          </Card>

          {/* Sign Out */}
          <Button 
            variant="destructive"
            className="w-full py-4 rounded-xl font-semibold scale-hover transition-all"
            onClick={() => {
              localStorage.removeItem('currentUserId');
              window.location.reload();
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
