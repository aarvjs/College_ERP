import React, { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";

const Attendance = () => {
  const [selectedSemester, setSelectedSemester] = useState("all");

  // Mock attendance data
  const semesterAttendance = {
    overall: 87,
    subjectWise: [
      { 
        id: 1,
        name: "Data Structures and Algorithms", 
        code: "CS201",
        present: 28,
        total: 32,
        percentage: 88,
        dates: [
          { date: "2023-03-01", status: "present" },
          { date: "2023-03-03", status: "present" },
          { date: "2023-03-08", status: "absent" },
          { date: "2023-03-10", status: "present" },
          { date: "2023-03-15", status: "present" },
          { date: "2023-03-17", status: "present" },
          { date: "2023-03-22", status: "present" },
          { date: "2023-03-24", status: "present" },
          { date: "2023-03-29", status: "present" },
          { date: "2023-03-31", status: "present" },
        ]
      },
      { 
        id: 2,
        name: "Database Management Systems", 
        code: "CS202",
        present: 26,
        total: 32,
        percentage: 81,
        dates: [
          { date: "2023-03-02", status: "present" },
          { date: "2023-03-04", status: "present" },
          { date: "2023-03-09", status: "present" },
          { date: "2023-03-11", status: "absent" },
          { date: "2023-03-16", status: "present" },
          { date: "2023-03-18", status: "present" },
          { date: "2023-03-23", status: "absent" },
          { date: "2023-03-25", status: "present" },
          { date: "2023-03-30", status: "present" },
        ]
      },
      { 
        id: 3,
        name: "Operating Systems", 
        code: "CS203",
        present: 31,
        total: 32,
        percentage: 97,
        dates: [
          { date: "2023-03-02", status: "present" },
          { date: "2023-03-04", status: "present" },
          { date: "2023-03-09", status: "present" },
          { date: "2023-03-11", status: "present" },
          { date: "2023-03-16", status: "present" },
          { date: "2023-03-18", status: "present" },
          { date: "2023-03-23", status: "present" },
          { date: "2023-03-25", status: "present" },
          { date: "2023-03-30", status: "present" },
        ]
      },
      { 
        id: 4,
        name: "Software Engineering", 
        code: "CS204",
        present: 25,
        total: 32,
        percentage: 78,
        dates: [
          { date: "2023-03-01", status: "present" },
          { date: "2023-03-03", status: "absent" },
          { date: "2023-03-08", status: "present" },
          { date: "2023-03-10", status: "present" },
          { date: "2023-03-15", status: "absent" },
          { date: "2023-03-17", status: "present" },
          { date: "2023-03-22", status: "present" },
          { date: "2023-03-24", status: "present" },
          { date: "2023-03-29", status: "absent" },
          { date: "2023-03-31", status: "present" },
        ]
      },
      { 
        id: 5,
        name: "Computer Networks", 
        code: "CS205",
        present: 23,
        total: 32,
        percentage: 72,
        dates: [
          { date: "2023-03-02", status: "absent" },
          { date: "2023-03-04", status: "present" },
          { date: "2023-03-09", status: "present" },
          { date: "2023-03-11", status: "absent" },
          { date: "2023-03-16", status: "present" },
          { date: "2023-03-18", status: "absent" },
          { date: "2023-03-23", status: "present" },
          { date: "2023-03-25", status: "present" },
          { date: "2023-03-30", status: "present" },
        ]
      },
    ]
  };

  const previousSubjects = [
    { 
      id: 6,
      name: "Introduction to Programming", 
      code: "CS101",
      semester: "1st Semester",
      present: 28,
      total: 32,
      percentage: 88,
    },
    { 
      id: 7,
      name: "Discrete Mathematics", 
      code: "MA101",
      semester: "1st Semester",
      present: 30,
      total: 32,
      percentage: 94,
    },
    { 
      id: 8,
      name: "Digital Logic Design", 
      code: "CS102",
      semester: "1st Semester",
      present: 29,
      total: 32,
      percentage: 91,
    },
    { 
      id: 9,
      name: "Object Oriented Programming", 
      code: "CS103",
      semester: "2nd Semester",
      present: 27,
      total: 32,
      percentage: 84,
    },
    { 
      id: 10,
      name: "Data Structures", 
      code: "CS104",
      semester: "2nd Semester",
      present: 26,
      total: 32,
      percentage: 81,
    },
  ];

  // Helper function to get the appropriate class for the progress indicator
  const getProgressColorClass = (value: number) => {
    if (value < 75) return "bg-destructive";
    if (value < 85) return "bg-yellow-500";
    return "bg-green-500";
  };

  // Helper function to format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  // Filter subjects based on selected semester
  const filteredSubjects = selectedSemester === "all" 
    ? [...semesterAttendance.subjectWise, ...previousSubjects]
    : selectedSemester === "current" 
      ? semesterAttendance.subjectWise
      : previousSubjects.filter(subject => subject.semester === selectedSemester);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Attendance Record</h1>
          <p className="text-muted-foreground">View and monitor your class attendance</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Select
            value={selectedSemester}
            onValueChange={setSelectedSemester}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Semesters</SelectItem>
              <SelectItem value="current">Current Semester</SelectItem>
              <SelectItem value="1st Semester">1st Semester</SelectItem>
              <SelectItem value="2nd Semester">2nd Semester</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="subjects">Subject Wise</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Current Semester</CardTitle>
                <CardDescription>Overall attendance percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-4">
                  <div className="text-4xl font-bold mb-2">{semesterAttendance.overall}%</div>
                  <Progress
                    value={semesterAttendance.overall}
                    className={cn("h-2", getProgressColorClass(semesterAttendance.overall))}
                  />
                  <p className="text-sm text-muted-foreground mt-4">
                    Minimum required: 75%
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Best Subject</CardTitle>
                <CardDescription>Highest attendance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-4">
                  <p className="font-medium">{semesterAttendance.subjectWise.reduce((prev, current) => 
                    (prev.percentage > current.percentage) ? prev : current
                  ).name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-3xl font-bold">{semesterAttendance.subjectWise.reduce((prev, current) => 
                      (prev.percentage > current.percentage) ? prev : current
                    ).percentage}%</span>
                    <span className="text-sm text-muted-foreground">
                      {semesterAttendance.subjectWise.reduce((prev, current) => 
                        (prev.percentage > current.percentage) ? prev : current
                      ).present}/{semesterAttendance.subjectWise.reduce((prev, current) => 
                        (prev.percentage > current.percentage) ? prev : current
                      ).total} classes
                    </span>
                  </div>
                  <Progress
                    value={semesterAttendance.subjectWise.reduce((prev, current) => 
                      (prev.percentage > current.percentage) ? prev : current
                    ).percentage}
                    className={cn("h-2 mt-2", "bg-green-500")}
                  />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Critical Subject</CardTitle>
                <CardDescription>Lowest attendance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-4">
                  <p className="font-medium">{semesterAttendance.subjectWise.reduce((prev, current) => 
                    (prev.percentage < current.percentage) ? prev : current
                  ).name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-3xl font-bold">{semesterAttendance.subjectWise.reduce((prev, current) => 
                      (prev.percentage < current.percentage) ? prev : current
                    ).percentage}%</span>
                    <span className="text-sm text-muted-foreground">
                      {semesterAttendance.subjectWise.reduce((prev, current) => 
                        (prev.percentage < current.percentage) ? prev : current
                      ).present}/{semesterAttendance.subjectWise.reduce((prev, current) => 
                        (prev.percentage < current.percentage) ? prev : current
                      ).total} classes
                    </span>
                  </div>
                  <Progress
                    value={semesterAttendance.subjectWise.reduce((prev, current) => 
                      (prev.percentage < current.percentage) ? prev : current
                    ).percentage}
                    className={cn("h-2 mt-2", getProgressColorClass(semesterAttendance.subjectWise.reduce((prev, current) => 
                      (prev.percentage < current.percentage) ? prev : current
                    ).percentage))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>All Subjects Overview</CardTitle>
              <CardDescription>Attendance records for all subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead>Present</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Percentage</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSubjects.map((subject) => (
                    <TableRow key={subject.id}>
                      <TableCell className="font-medium">{subject.name}</TableCell>
                      <TableCell>{subject.code}</TableCell>
                      <TableCell>{subject.present}</TableCell>
                      <TableCell>{subject.total}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span>{subject.percentage}%</span>
                          <Progress 
                            value={subject.percentage} 
                            className={cn("h-2 w-24", getProgressColorClass(subject.percentage))}
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs",
                          subject.percentage >= 85 
                            ? "bg-green-500/10 text-green-500" 
                            : subject.percentage >= 75 
                              ? "bg-yellow-500/10 text-yellow-500"
                              : "bg-destructive/10 text-destructive"
                        )}>
                          {subject.percentage >= 85 
                            ? "Excellent" 
                            : subject.percentage >= 75 
                              ? "Good"
                              : "Critical"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="subjects" className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredSubjects.map((subject) => (
              <Card key={subject.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{subject.name} ({subject.code})</CardTitle>
                  <CardDescription>Attendance details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Attendance Percentage</h4>
                      <div className="text-2xl font-bold">{subject.percentage}%</div>
                      <Progress 
                        value={subject.percentage} 
                        className={cn("h-2 mt-2", getProgressColorClass(subject.percentage))}
                      />
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Classes Attended</h4>
                      <div className="text-2xl font-bold">{subject.present}/{subject.total}</div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {subject.total - subject.present} classes missed
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Status</h4>
                      <div className={cn(
                        "text-lg font-bold",
                        subject.percentage >= 85 
                          ? "text-green-500" 
                          : subject.percentage >= 75 
                            ? "text-yellow-500"
                            : "text-destructive"
                      )}>
                        {subject.percentage >= 85 
                          ? "Excellent" 
                          : subject.percentage >= 75 
                            ? "Good"
                            : "Critical"}
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {subject.percentage < 75 
                          ? `Need ${Math.ceil((0.75 * subject.total) - subject.present)} more classes for 75%` 
                          : "Above minimum requirement"}
                      </p>
                    </div>
                  </div>
                  
                  {'dates' in subject && (
                    <div className="mt-6">
                      <h4 className="text-sm font-medium mb-3">Recent Attendance</h4>
                      <div className="flex flex-wrap gap-2">
                        {(subject as any).dates.slice(0, 10).map((record: any, index: number) => (
                          <div 
                            key={index}
                            className={cn(
                              "px-3 py-2 rounded-md text-sm border",
                              record.status === "present" 
                                ? "border-green-500/20 bg-green-500/10 text-green-500" 
                                : "border-destructive/20 bg-destructive/10 text-destructive"
                            )}
                          >
                            <span className="font-medium">{formatDate(record.date)}</span>
                            <span className="ml-1 capitalize">({record.status})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="calendar" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly View</CardTitle>
              <CardDescription>Calendar based attendance record</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  <Calendar
                    mode="single"
                    selected={new Date()}
                    className="rounded-md border"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-center gap-4">
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                  <span className="text-sm">Present</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-destructive mr-2"></div>
                  <span className="text-sm">Absent</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 rounded-full bg-gray-300 mr-2"></div>
                  <span className="text-sm">No Class</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Attendance;
