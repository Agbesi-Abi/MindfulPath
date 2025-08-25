import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function ProviderLogin() {
  const [inviteCode, setInviteCode] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useMutation({
    mutationFn: async (code: string) => {
      const response = await apiRequest("POST", "/api/provider/login", { inviteCode: code });
      return response.json();
    },
    onSuccess: (data) => {
      localStorage.setItem("mindtrack_provider", JSON.stringify(data.provider));
      setLocation("/provider/dashboard");
    },
    onError: () => {
      toast({
        title: "Login Failed",
        description: "Invalid invite code. Please try 'THERAPY123' for demo purposes.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    loginMutation.mutate(inviteCode);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 fade-in">
        <div className="text-center">
          <img 
            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
            alt="Professional therapist workspace" 
            className="w-24 h-24 mx-auto rounded-full object-cover mb-6 shadow-lg"
          />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Provider Portal</h2>
          <p className="text-gray-600">Access your patient dashboard with your invite code</p>
        </div>
        
        <Card>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="inviteCode" className="block text-sm font-medium text-gray-700 mb-2">
                  Invite Code
                </Label>
                <Input
                  id="inviteCode"
                  data-testid="input-invite-code"
                  type="text"
                  required
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  className="w-full"
                  placeholder="Enter your invite code"
                />
              </div>
              
              <Button 
                type="submit" 
                data-testid="button-login"
                className="w-full bg-primary hover:bg-primary-dark"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? "Accessing..." : "Access Dashboard"}
              </Button>
              
              <div className="text-center">
                <button 
                  type="button" 
                  data-testid="link-user-portal"
                  onClick={() => setLocation("/user/signup")}
                  className="text-sm text-primary hover:text-primary-dark transition-smooth"
                >
                  Are you a user? Click here to access the user portal
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
