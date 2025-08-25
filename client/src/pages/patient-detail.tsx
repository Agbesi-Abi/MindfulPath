import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import ProgressChart from "@/components/progress-chart";

interface PatientDetail {
  id: string;
  userId: string;
  riskFlag: string;
  lastActivity: string;
  user: {
    firstName: string;
    lastName: string;
  };
  sessions: Array<{
    id: string;
    activity: string;
    mood: number;
    date: string;
  }>;
}

export default function PatientDetail() {
  const { patientId } = useParams();
  const [, setLocation] = useLocation();

  const { data: patient, isLoading } = useQuery<PatientDetail>({
    queryKey: ["/api/patients", patientId],
    enabled: !!patientId,
  });

  const handleBack = () => {
    setLocation("/provider/dashboard");
  };

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "low": return "bg-success/10 text-success";
      case "medium": return "bg-warning/10 text-warning";
      case "high": return "bg-danger/10 text-danger";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Patient Not Found</h1>
          <Button onClick={handleBack}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  // Generate sample progress data for chart
  const progressData = patient.sessions.map((session, index) => ({
    week: `Week ${index + 1}`,
    mood: session.mood,
  })).reverse();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 fade-in">
        {/* Back Button */}
        <Button 
          onClick={handleBack}
          variant="ghost"
          data-testid="button-back"
          className="flex items-center text-primary hover:text-primary-dark mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </Button>

        {/* Patient Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xl font-medium text-gray-600">
                  {patient.user.firstName[0]}{patient.user.lastName[0]}
                </span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900" data-testid="text-patient-name">
                  {patient.user.firstName} {patient.user.lastName}
                </h1>
                <p className="text-gray-600" data-testid="text-patient-id">
                  #{patient.id.slice(0, 8)}
                </p>
                <div className="flex items-center mt-2">
                  <Badge 
                    className={getRiskBadgeColor(patient.riskFlag)}
                    data-testid="badge-risk-level"
                  >
                    {patient.riskFlag.charAt(0).toUpperCase() + patient.riskFlag.slice(1)} Risk
                  </Badge>
                  <span className="ml-4 text-sm text-gray-500">
                    Joined: {formatDate(patient.lastActivity)}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Chart and Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Progress Chart */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Progress Overview</h2>
              <div className="h-64">
                <ProgressChart data={progressData} />
              </div>
            </CardContent>
          </Card>

          {/* Recent Sessions */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Sessions</h2>
              <div className="space-y-4">
                {patient.sessions.slice(0, 3).map((session, index) => (
                  <div 
                    key={session.id} 
                    className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50"
                    data-testid={`session-${index}`}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900" data-testid={`session-date-${index}`}>
                          {formatDate(session.date)}
                        </p>
                        <span className="text-xs text-gray-500" data-testid={`session-time-${index}`}>
                          {formatTime(session.date)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1" data-testid={`session-activity-${index}`}>
                        {session.activity}
                      </p>
                      <div className="flex items-center mt-2">
                        <span className="text-xs text-gray-500">Mood: </span>
                        <span className="text-xs font-medium text-primary ml-1" data-testid={`session-mood-${index}`}>
                          {session.mood}/10
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
