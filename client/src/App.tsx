import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import ProviderLogin from "@/pages/provider-login";
import ProviderDashboard from "@/pages/provider-dashboard";
import PatientDetail from "@/pages/patient-detail";
import UserSignup from "@/pages/user-signup";
import UserOnboarding from "@/pages/user-onboarding";
import UserDashboard from "@/pages/user-dashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ProviderLogin} />
      <Route path="/provider/login" component={ProviderLogin} />
      <Route path="/provider/dashboard" component={ProviderDashboard} />
      <Route path="/provider/patients/:patientId" component={PatientDetail} />
      <Route path="/user/signup" component={UserSignup} />
      <Route path="/user/onboarding" component={UserOnboarding} />
      <Route path="/user/dashboard" component={UserDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gray-50">
          <Toaster />
          <Router />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
