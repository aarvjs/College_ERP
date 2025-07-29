
import React from "react";
import { 
  BarChart3, 
  Book, 
  Calendar, 
  ChevronRight, 
  ClipboardList, 
  FileText, 
  GraduationCap, 
  ListChecks, 
  MessageSquare, 
  User, 
  Users 
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FacultyDashboard = () => {
  console.log("Rendering FacultyDashboard component");
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Faculty Dashboard</h1>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Users className="w-5 h-5 mr-2 text-accent" />
                  Classes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">6</div>
                <p className="text-muted-foreground text-sm">Active classes this semester</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2 text-accent" />
                  Students
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">142</div>
                <p className="text-muted-foreground text-sm">Total students</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-accent" />
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">12</div>
                <p className="text-muted-foreground text-sm">Tasks requiring attention</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-accent" />
                Today's Schedule
              </CardTitle>
              <CardDescription>Your classes for today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Data Structures</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 3rd Semester</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">9:30 AM - 11:00 AM</Badge>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Room 302</Badge>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Database Management</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 5th Semester</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">1:00 PM - 2:30 PM</Badge>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Room 103</Badge>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Software Engineering</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 5th Semester</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">3:00 PM - 4:30 PM</Badge>
                  <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Room 305</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <ClipboardList className="w-5 h-5 mr-2 text-accent" />
                Pending Tasks
              </CardTitle>
              <CardDescription>Tasks requiring your attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border rounded-md p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Grade Assignments</h3>
                  <p className="text-sm text-muted-foreground">Data Structures - 28 submissions</p>
                </div>
                <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Due Today</Badge>
              </div>

              <div className="border rounded-md p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Update Attendance</h3>
                  <p className="text-sm text-muted-foreground">Software Engineering - Last Week</p>
                </div>
                <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">Overdue</Badge>
              </div>

              <div className="border rounded-md p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Prepare Mid-Term Questions</h3>
                  <p className="text-sm text-muted-foreground">Database Management</p>
                </div>
                <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Due in 3 days</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="classes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">My Classes</CardTitle>
              <CardDescription>Classes you are teaching this semester</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Data Structures</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 3rd Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>48 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Database Management</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 5th Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>36 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Software Engineering</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 5th Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>42 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Computer Networks</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 6th Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>38 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Operating Systems</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 4th Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>45 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>

              <div className="border rounded-md p-4 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                  <h3 className="font-semibold">Artificial Intelligence</h3>
                  <p className="text-sm text-muted-foreground">B.Tech CSE - 7th Semester</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>28 Students</Badge>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Tasks</CardTitle>
              <CardDescription>All tasks requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-3">Attendance</h3>
                  <div className="space-y-3">
                    <div className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Update Attendance</h4>
                        <p className="text-sm text-muted-foreground">Software Engineering - Last Week</p>
                      </div>
                      <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20">Overdue</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Grading</h3>
                  <div className="space-y-3">
                    <div className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Grade Assignments</h4>
                        <p className="text-sm text-muted-foreground">Data Structures - 28 submissions</p>
                      </div>
                      <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Due Today</Badge>
                    </div>

                    <div className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Grade Quiz</h4>
                        <p className="text-sm text-muted-foreground">Operating Systems - 45 submissions</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Due in 2 days</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Exam Preparation</h3>
                  <div className="space-y-3">
                    <div className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Prepare Mid-Term Questions</h4>
                        <p className="text-sm text-muted-foreground">Database Management</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Due in 3 days</Badge>
                    </div>

                    <div className="border rounded-md p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Submit Question Papers</h4>
                        <p className="text-sm text-muted-foreground">All Subjects</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">Due in 1 week</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FacultyDashboard;
