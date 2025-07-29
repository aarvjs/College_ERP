import React from "react";
import { Link } from "react-router-dom";
import { 
  BarChart3, 
  Bell, 
  Book, 
  Calendar, 
  ChevronRight, 
  FileText, 
  MessageSquare, 
  Settings,
  UserCheck 
} from "lucide-react";
import AttendanceCard from "@/components/AttendanceCard";
import TransportCard from "@/components/TransportCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const Index = () => {
  // Mock data for dashboard
  const recentAttendance = [
    { subject: "Data Structures", percentage: 92, present: 46, total: 50 },
    { subject: "Software Engineering", percentage: 76, present: 38, total: 50 },
    { subject: "Database Management", percentage: 84, present: 42, total: 50 },
  ];

  const totalAttendance = {
    percentage: 87,
    present: 126,
    total: 145
  };

  // Helper to determine the color based on the percentage
  const getProgressColorClass = (value: number) => {
    if (value < 75) return "bg-destructive";
    if (value < 85) return "bg-yellow-500";
    return "bg-green-500";
  };

  // Helper function to render assignment status badge
  const getAssignmentStatusBadge = (status: string) => {
    switch (status) {
      case "due-soon":
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Due Soon</Badge>;
      case "completed":
        return <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Completed</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Pending</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Student Dashboard</h1>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive flex items-center justify-center text-[10px] text-destructive-foreground">3</span>
          </Button>
          <Button variant="outline" size="icon">
            <MessageSquare className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Total Attendance Card */}
      <Card className="animate-scale-in">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center">
            <UserCheck className="w-5 h-5 mr-2 text-accent" />
            Overall Attendance
          </CardTitle>
          <CardDescription>Your attendance across all subjects</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1">
              <div className="text-3xl font-bold mb-2">{totalAttendance.percentage}%</div>
              <Progress
                value={totalAttendance.percentage}
                className={cn("h-2.5", getProgressColorClass(totalAttendance.percentage))}
              />
              <p className="text-sm mt-2 text-muted-foreground">
                Present: {totalAttendance.present}/{totalAttendance.total} classes
              </p>
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2">Attendance Status</p>
              <div className={cn(
                "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                totalAttendance.percentage >= 85 
                  ? "bg-green-500/10 text-green-500" 
                  : totalAttendance.percentage >= 75 
                    ? "bg-yellow-500/10 text-yellow-500"
                    : "bg-destructive/10 text-destructive"
              )}>
                {totalAttendance.percentage >= 85 
                  ? "Excellent" 
                  : totalAttendance.percentage >= 75 
                    ? "Good"
                    : "Critical"}
              </div>
              <div className="mt-2">
                <Link to="/attendance" className="text-sm text-accent hover:underline flex items-center">
                  View detailed attendance <ChevronRight className="h-3 w-3 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Attendance Summary Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <UserCheck className="w-5 h-5 mr-2 text-accent" />
              Recent Attendance
            </CardTitle>
            <CardDescription>Your attendance for recent subjects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAttendance.map((item, index) => (
                <AttendanceCard
                  key={index}
                  subject={item.subject}
                  percentage={item.percentage}
                  present={item.present}
                  total={item.total}
                />
              ))}
              <Button asChild variant="ghost" className="w-full">
                <Link to="/attendance" className="flex items-center justify-between">
                  <span>View All Subjects</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Exams Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-accent" />
              Upcoming Exams
            </CardTitle>
            <CardDescription>Your scheduled examinations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Upcoming exams data would go here */}
              <Button asChild variant="ghost" className="w-full">
                <Link to="/results" className="flex items-center justify-between">
                  <span>View All Exams</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Today's Classes */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-accent" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your classes for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {/* Today's classes data would go here */}
              <Button asChild variant="ghost" className="w-full mt-2">
                <Link to="/timetable" className="flex items-center justify-between">
                  <span>View Full Timetable</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Assignments */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <FileText className="w-5 h-5 mr-2 text-accent" />
              Recent Assignments
            </CardTitle>
            <CardDescription>Your assignments status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Recent assignments data would go here */}
              <Button variant="ghost" className="w-full">
                <span className="flex items-center justify-between w-full">
                  <span>View All Assignments</span>
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Library Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              <Book className="w-5 h-5 mr-2 text-accent" />
              Library
            </CardTitle>
            <CardDescription>Your borrowed books</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Library data would go here */}
              <Button asChild variant="ghost" className="w-full">
                <Link to="/library" className="flex items-center justify-between">
                  <span>Go to Library</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transport Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center">
              Transportation
            </CardTitle>
            <CardDescription>Your next bus</CardDescription>
          </CardHeader>
          <CardContent>
            <TransportCard
              busNumber="B42"
              route="Campus to City Center"
              time="5:30 PM"
              status="on-time"
              className="mb-4"
            />
            <Button asChild variant="ghost" className="w-full">
              <Link to="/transportation" className="flex items-center justify-between">
                <span>View All Routes</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
