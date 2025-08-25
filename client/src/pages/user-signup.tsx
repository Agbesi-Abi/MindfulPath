import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function UserSignup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const signupMutation = useMutation({
    mutationFn: async (userData: typeof formData) => {
      const response = await apiRequest("POST", "/api/users/signup", { ...userData, role: "user" });
      return response.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("mindtrack_user", JSON.stringify(data.user));
      setLocation("/user/onboarding");
    },
    onError: (error: any) => {
      toast({
        title: "Signup Failed",
        description: error.message || "Failed to create account. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    signupMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 fade-in">
        <div className="text-center">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
            alt="Peaceful meditation setting" 
            className="w-24 h-24 mx-auto rounded-full object-cover mb-6 shadow-lg"
          />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to MindTrack</h2>
          <p className="text-gray-600">Start your mental wellness journey today</p>
        </div>
        
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    data-testid="input-first-name"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange("firstName")}
                    className="w-full"
                    placeholder="Your first name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    data-testid="input-last-name"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange("lastName")}
                    className="w-full"
                    placeholder="Your last name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    data-testid="input-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange("email")}
                    className="w-full"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <Button 
                type="submit" 
                data-testid="button-continue"
                className="w-full bg-primary hover:bg-primary-dark"
                disabled={signupMutation.isPending}
              >
                {signupMutation.isPending ? "Creating Account..." : "Continue to Onboarding"}
              </Button>
              
              <div className="text-center">
                <button 
                  type="button" 
                  data-testid="link-provider-portal"
                  onClick={() => setLocation("/provider/login")}
                  className="text-sm text-primary hover:text-primary-dark transition-smooth"
                >
                  Are you a provider? Access provider portal
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
