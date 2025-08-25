import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CheckCircle, Edit3, Zap } from "lucide-react";

export default function UserDashboard() {
  const [reflectionData, setReflectionData] = useState({
    gratitude: "",
    challenge: "",
    mood: "",
  });
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const user = JSON.parse(localStorage.getItem("mindtrack_user") || "null");

  useEffect(() => {
    if (!user) {
      setLocation("/user/signup");
    }
  }, [user, setLocation]);

  const { data: reflections } = useQuery({
    queryKey: ["/api/users", user?.id, "reflections"],
    enabled: !!user?.id,
  });

  const reflectionMutation = useMutation({
    mutationFn: async (data: typeof reflectionData) => {
      const response = await apiRequest("POST", "/api/reflections", {
        userId: user.id,
        gratitude: data.gratitude,
        challenge: data.challenge,
        mood: parseInt(data.mood),
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Reflection Saved! 🌟",
        description: "Your reflection has been saved successfully.",
      });
      setReflectionData({ gratitude: "", challenge: "", mood: "" });
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "Failed to save reflection. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("mindtrack_user");
    localStorage.removeItem("mindtrack_onboarding");
    setLocation("/user/signup");
  };

  const handleSwitchPortal = () => {
    setLocation("/provider/login");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionData.gratitude.trim() || !reflectionData.challenge.trim() || !reflectionData.mood) {
      toast({
        title: "Incomplete Reflection",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    reflectionMutation.mutate(reflectionData);
  };

  const handleInputChange = (field: keyof typeof reflectionData) => (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    setReflectionData(prev => ({ ...prev, [field]: e.target.value }));
  };

  if (!user) return null;

  const reflectionCount = reflections?.length || 0;
  const avgMood = reflections?.length 
    ? (reflections.reduce((sum: number, r: any) => sum + r.mood, 0) / reflections.length).toFixed(1)
    : "0";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-sm">M</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">MindTrack</span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                data-testid="button-switch-portal"
                onClick={handleSwitchPortal}
                className="text-sm text-gray-600 hover:text-primary transition-smooth"
              >
                Switch Portal
              </button>
              <button 
                data-testid="button-logout"
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-danger transition-smooth"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 fade-in">
        {/* Welcome Header */}
        <div className="text-center mb-8">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400" 
            alt="Peaceful sunrise landscape" 
            className="w-full h-48 object-cover rounded-xl shadow-lg mb-6"
          />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Good Morning, <span data-testid="text-user-name">{user.firstName}</span>
          </h1>
          <p className="text-gray-600">Today is a new opportunity for growth and wellness</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Video */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Wellness Video</h2>
              <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <p className="text-gray-500" data-testid="text-video-title">5-Minute Morning Meditation</p>
                  <p className="text-sm text-gray-400">Click to play guided meditation</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Duration: 5:24</span>
                <span>Beginner Friendly</span>
              </div>
            </CardContent>
          </Card>

          {/* Daily Reflection */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Daily Reflection</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="gratitude" className="block text-sm font-medium text-gray-700 mb-2">
                    What are you grateful for today?
                  </Label>
                  <Textarea
                    id="gratitude"
                    data-testid="textarea-gratitude"
                    rows={3}
                    required
                    value={reflectionData.gratitude}
                    onChange={handleInputChange("gratitude")}
                    className="resize-none"
                    placeholder="Share three things you're grateful for..."
                  />
                </div>
                
                <div>
                  <Label htmlFor="challenge" className="block text-sm font-medium text-gray-700 mb-2">
                    What's one challenge you're working through?
                  </Label>
                  <Textarea
                    id="challenge"
                    data-testid="textarea-challenge"
                    rows={3}
                    required
                    value={reflectionData.challenge}
                    onChange={handleInputChange("challenge")}
                    className="resize-none"
                    placeholder="Describe a challenge and how you're addressing it..."
                  />
                </div>
                
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    How is your mood right now?
                  </Label>
                  <div className="flex items-center space-x-4">
                    {[
                      { value: "1", emoji: "😢" },
                      { value: "2", emoji: "😔" },
                      { value: "3", emoji: "😐" },
                      { value: "4", emoji: "🙂" },
                      { value: "5", emoji: "😊" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input 
                          type="radio" 
                          name="currentMood" 
                          value={option.value}
                          data-testid={`radio-current-mood-${option.value}`}
                          className="mr-2 text-primary"
                          onChange={handleInputChange("mood")}
                        />
                        <span className="text-2xl">{option.emoji}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  data-testid="button-save-reflection"
                  className="w-full bg-primary hover:bg-primary-dark"
                  disabled={reflectionMutation.isPending}
                >
                  {reflectionMutation.isPending ? "Saving..." : "Save Reflection"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Recent Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-days-active">12</p>
                <p className="text-sm text-gray-600">Days Active</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Edit3 className="w-8 h-8 text-success" />
                </div>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-reflections">
                  {reflectionCount}
                </p>
                <p className="text-sm text-gray-600">Reflections</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-warning" />
                </div>
                <p className="text-2xl font-bold text-gray-900" data-testid="text-avg-mood">
                  {avgMood}
                </p>
                <p className="text-sm text-gray-600">Avg Mood</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
