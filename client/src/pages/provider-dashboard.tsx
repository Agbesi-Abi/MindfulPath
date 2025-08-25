import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, CheckCircle, AlertTriangle } from "lucide-react";

interface Patient {
  id: string;
  userId: string;
  riskFlag: string;
  lastActivity: string;
  user: {
    firstName: string;
    lastName: string;
  };
}

export default function ProviderDashboard() {
  const [, setLocation] = useLocation();

  const provider = JSON.parse(localStorage.getItem("mindtrack_provider") || "null");

  useEffect(() => {
    if (!provider) {
      setLocation("/provider/login");
    }
  }, [provider, setLocation]);

  const { data: patients, isLoading } = useQuery({
    queryKey: ["/api/provider", provider?.id, "patients"],
    enabled: !!provider?.id,
  });

  const handleLogout = () => {
    localStorage.removeItem("mindtrack_provider");
    setLocation("/provider/login");
  };

  const handleSwitchPortal = () => {
    setLocation("/user/signup");
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return "Just now";
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "low": return "bg-success/10 text-success";
      case "medium": return "bg-warning/10 text-warning";
      case "high": return "bg-danger/10 text-danger";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  if (!provider) return null;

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

      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 fade-in">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Provider Dashboard</h1>
          <p className="text-gray-600">Monitor your patients' mental health progress</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Patients</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-total-patients">
                    {patients?.length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-success/10 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-success" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active Sessions</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-active-sessions">
                    {patients?.filter((p: Patient) => p.riskFlag !== "high").length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-warning/10 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Risk Flags</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-risk-flags">
                    {patients?.filter((p: Patient) => p.riskFlag === "medium" || p.riskFlag === "high").length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patients Table */}
        <Card>
          <CardContent className="p-0">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Patient Overview</h2>
            </div>
            
            {isLoading ? (
              <div className="p-6">
                <div className="animate-pulse space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/6"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Patient
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Activity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Risk Flag
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {patients?.map((patient: Patient) => (
                      <tr 
                        key={patient.id} 
                        className="hover:bg-gray-50 transition-smooth cursor-pointer"
                        onClick={() => setLocation(`/provider/patients/${patient.id}`)}
                        data-testid={`row-patient-${patient.id}`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-600">
                                {patient.user.firstName[0]}{patient.user.lastName[0]}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900" data-testid={`text-patient-name-${patient.id}`}>
                                {patient.user.firstName} {patient.user.lastName}
                              </div>
                              <div className="text-sm text-gray-500" data-testid={`text-patient-id-${patient.id}`}>
                                #{patient.id.slice(0, 8)}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900" data-testid={`text-last-activity-${patient.id}`}>
                            {formatTimeAgo(patient.lastActivity)}
                          </div>
                          <div className="text-sm text-gray-500">Recent activity</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge 
                            className={getRiskBadgeColor(patient.riskFlag)}
                            data-testid={`badge-risk-${patient.id}`}
                          >
                            {patient.riskFlag.charAt(0).toUpperCase() + patient.riskFlag.slice(1)}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            data-testid={`button-view-details-${patient.id}`}
                            className="text-primary hover:text-primary-dark"
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
