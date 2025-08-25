import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function UserOnboarding() {
  const [formData, setFormData] = useState({
    mood: "",
    goal: "",
    preference: "",
  });
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const user = JSON.parse(localStorage.getItem("mindtrack_user") || "null");

  useEffect(() => {
    if (!user) {
      setLocation("/user/signup");
    }
  }, [user, setLocation]);

  const onboardingMutation = useMutation({
    mutationFn: async (onboardingData: typeof formData) => {
      const response = await apiRequest("POST", `/api/users/${user.id}/onboarding`, { onboardingData });
      return response.json();
    },
    onSuccess: () => {
      localStorage.setItem("mindtrack_onboarding", JSON.stringify(formData));
      setLocation("/user/dashboard");
    },
    onError: () => {
      toast({
        title: "Setup Failed",
        description: "Failed to complete onboarding. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.mood || !formData.goal || !formData.preference) {
      toast({
        title: "Incomplete Form",
        description: "Please answer all questions to continue.",
        variant: "destructive",
      });
      return;
    }
    onboardingMutation.mutate(formData);
  };

  const handleRadioChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8 fade-in">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Let's Get to Know You</h2>
          <p className="text-gray-600">Help us personalize your mental wellness experience</p>
        </div>
        
        <Card>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Question 1: Current Mood */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  How are you feeling today?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {[
                    { value: "1", emoji: "😢", label: "Very Low" },
                    { value: "2", emoji: "😔", label: "Low" },
                    { value: "3", emoji: "😐", label: "Neutral" },
                    { value: "4", emoji: "🙂", label: "Good" },
                    { value: "5", emoji: "😊", label: "Great" },
                  ].map((option) => (
                    <label 
                      key={option.value}
                      className={`flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-smooth ${
                        formData.mood === option.value 
                          ? "border-primary bg-primary/5" 
                          : "border-gray-200 hover:border-primary"
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="mood" 
                        value={option.value}
                        data-testid={`radio-mood-${option.value}`}
                        className="sr-only"
                        onChange={(e) => handleRadioChange("mood", e.target.value)}
                      />
                      <span className="text-2xl mb-2">{option.emoji}</span>
                      <span className="text-sm text-gray-600">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Question 2: Primary Goal */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  What's your primary wellness goal?
                </label>
                <div className="space-y-3">
                  {[
                    { value: "anxiety", title: "Manage Anxiety", description: "Learn techniques to reduce worry and stress" },
                    { value: "depression", title: "Combat Depression", description: "Build positive habits and mindsets" },
                    { value: "sleep", title: "Improve Sleep", description: "Develop better sleep patterns and quality" },
                    { value: "general", title: "General Wellbeing", description: "Overall mental health and happiness" },
                  ].map((option) => (
                    <label 
                      key={option.value}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-smooth ${
                        formData.goal === option.value 
                          ? "border-primary bg-primary/5" 
                          : "border-gray-200 hover:border-primary"
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="goal" 
                        value={option.value}
                        data-testid={`radio-goal-${option.value}`}
                        className="mr-4 text-primary"
                        onChange={(e) => handleRadioChange("goal", e.target.value)}
                      />
                      <div>
                        <span className="font-medium text-gray-900">{option.title}</span>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Question 3: Preferred Activity */}
              <div>
                <label className="block text-lg font-medium text-gray-900 mb-4">
                  How do you prefer to engage with content?
                </label>
                <div className="space-y-3">
                  {[
                    { value: "video", title: "Video Content", description: "Guided videos and visual learning" },
                    { value: "audio", title: "Audio & Meditation", description: "Podcasts and guided meditation" },
                    { value: "reading", title: "Reading & Writing", description: "Articles and journaling exercises" },
                    { value: "interactive", title: "Interactive Activities", description: "Exercises and self-assessments" },
                  ].map((option) => (
                    <label 
                      key={option.value}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-smooth ${
                        formData.preference === option.value 
                          ? "border-primary bg-primary/5" 
                          : "border-gray-200 hover:border-primary"
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="preference" 
                        value={option.value}
                        data-testid={`radio-preference-${option.value}`}
                        className="mr-4 text-primary"
                        onChange={(e) => handleRadioChange("preference", e.target.value)}
                      />
                      <div>
                        <span className="font-medium text-gray-900">{option.title}</span>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              <Button 
                type="submit" 
                data-testid="button-complete-setup"
                className="w-full bg-primary hover:bg-primary-dark py-4"
                disabled={onboardingMutation.isPending}
              >
                {onboardingMutation.isPending ? "Setting Up..." : "Complete Setup"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
