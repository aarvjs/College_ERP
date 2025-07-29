
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, UserCheck, Clock, AlertTriangle, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const FacultyAttendance = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [selectedClass, setSelectedClass] = useState<string>("CS101");
  const [selectedSection, setSelectedSection] = useState<string>("A");
  
  // Mock student data - in a real app this would come from an API
  const [students, setStudents] = useState([
    { id: 1, name: "Alice Johnson", rollNo: "CS21001", status: "present" },
    { id: 2, name: "Bob Smith", rollNo: "CS21002", status: "present" },
    { id: 3, name: "Charlie Brown", rollNo: "CS21003", status: "absent" },
    { id: 4, name: "Diana Ross", rollNo: "CS21004", status: "present" },
    { id: 5, name: "Edward Norton", rollNo: "CS21005", status: "present" },
    { id: 6, name: "Fiona Apple", rollNo: "CS21006", status: "absent" },
    { id: 7, name: "George Clooney", rollNo: "CS21007", status: "present" },
    { id: 8, name: "Hannah Montana", rollNo: "CS21008", status: "present" },
  ]);

  const updateAttendance = (studentId: number, status: "present" | "absent") => {
    setStudents(
      students.map((student) =>
        student.id === studentId ? { ...student, status } : student
      )
    );
  };

  const saveAttendance = () => {
    // In a real app, this would send data to your backend
    toast({
      title: "Attendance saved",
      description: `Attendance for ${format(date, "PPP")} has been recorded.`,
    });
  };

  const courseOptions = [
    { id: "CS101", name: "Introduction to Computer Science" },
    { id: "CS201", name: "Data Structures" },
    { id: "CS301", name: "Algorithms" },
    { id: "CS401", name: "Artificial Intelligence" },
  ];

  const sectionOptions = ["A", "B", "C", "D"];

  return (
    <div className="space-y-6">
      <Tabs defaultValue="markAttendance" className="w-full">
        <TabsList className="grid grid-cols-2 w-full md:w-[400px]">
          <TabsTrigger value="markAttendance">Mark Attendance</TabsTrigger>
          <TabsTrigger value="myAttendance">My Attendance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="markAttendance" className="space-y-6 mt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Card className="md:w-[300px] flex-shrink-0">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <CalendarIcon className="w-5 h-5 mr-2 text-accent" />
                  Select Date
                </CardTitle>
                <CardDescription>
                  Choose a date to mark attendance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(selectedDate) => selectedDate && setDate(selectedDate)}
                  className="pointer-events-auto"
                  disabled={(date) => date > new Date()}
                />
              </CardContent>
            </Card>

            <div className="flex-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Class Information</CardTitle>
                  <CardDescription>
                    Select class and section to mark attendance for {format(date, "PPP")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Course</label>
                      <Select 
                        value={selectedClass} 
                        onValueChange={setSelectedClass}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent>
                          {courseOptions.map(course => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.id}: {course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Section</label>
                      <Select 
                        value={selectedSection} 
                        onValueChange={setSelectedSection}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select section" />
                        </SelectTrigger>
                        <SelectContent>
                          {sectionOptions.map(section => (
                            <SelectItem key={section} value={section}>
                              Section {section}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <UserCheck className="w-5 h-5 mr-2 text-accent" />
                    Student Attendance
                  </CardTitle>
                  <CardDescription>
                    Mark attendance for {selectedClass} - Section {selectedSection} on {format(date, "PPP")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Roll No</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {students.map((student) => (
                          <TableRow key={student.id}>
                            <TableCell>{student.rollNo}</TableCell>
                            <TableCell>{student.name}</TableCell>
                            <TableCell>
                              <Badge
                                variant={student.status === "present" ? "default" : "destructive"}
                              >
                                {student.status === "present" ? "Present" : "Absent"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                              <Button
                                size="sm"
                                variant={student.status === "present" ? "default" : "outline"}
                                className="inline-flex items-center"
                                onClick={() => updateAttendance(student.id, "present")}
                              >
                                <Check className="w-4 h-4 mr-1" />
                                Present
                              </Button>
                              <Button
                                size="sm"
                                variant={student.status === "absent" ? "destructive" : "outline"}
                                className="inline-flex items-center"
                                onClick={() => updateAttendance(student.id, "absent")}
                              >
                                <X className="w-4 h-4 mr-1" />
                                Absent
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button onClick={saveAttendance} className="inline-flex items-center">
                      <UserCheck className="w-4 h-4 mr-2" />
                      Save Attendance
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="myAttendance" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <UserCheck className="w-5 h-5 mr-2 text-green-500" />
                  Present Days
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">22</div>
                <p className="text-muted-foreground text-sm">Current Month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-amber-500" />
                  Absences
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">2</div>
                <p className="text-muted-foreground text-sm">Current Month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-500" />
                  Average Time In
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">8:45 AM</div>
                <p className="text-muted-foreground text-sm">Current Month</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-accent" />
                Attendance Summary
              </CardTitle>
              <CardDescription>Current semester attendance record</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Overall Attendance</span>
                  <span className="text-sm font-medium">92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium">Recent Attendance</h3>
                
                {[
                  { date: "2023-05-02", day: "Monday", status: "Present", timeIn: "8:30 AM", timeOut: "4:30 PM" },
                  { date: "2023-05-03", day: "Tuesday", status: "Present", timeIn: "8:45 AM", timeOut: "4:15 PM" },
                  { date: "2023-05-04", day: "Wednesday", status: "Present", timeIn: "8:50 AM", timeOut: "4:30 PM" },
                  { date: "2023-05-05", day: "Thursday", status: "Absent", timeIn: "-", timeOut: "-" },
                  { date: "2023-05-06", day: "Friday", status: "Present", timeIn: "8:30 AM", timeOut: "4:00 PM" },
                  { date: "2023-05-09", day: "Monday", status: "Present", timeIn: "8:40 AM", timeOut: "4:30 PM" },
                  { date: "2023-05-10", day: "Tuesday", status: "Present", timeIn: "8:30 AM", timeOut: "4:15 PM" },
                ].map((record, index) => (
                  <div key={index} className="border rounded-md p-4 flex flex-col sm:flex-row justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{record.day}</span>
                        <span className="text-sm text-muted-foreground">{record.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-2 sm:mt-0">
                      <Badge variant={record.status === "Present" ? "default" : "destructive"}>
                        {record.status}
                      </Badge>
                      {record.status === "Present" && (
                        <span className="text-sm text-muted-foreground">
                          {record.timeIn} - {record.timeOut}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-accent" />
                Leave Balance
              </CardTitle>
              <CardDescription>Current academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="border rounded-md p-4">
                  <div className="text-sm font-medium text-muted-foreground mb-1">Casual Leave</div>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl font-bold">8</span>
                    <span className="text-sm text-muted-foreground">/ 12 days</span>
                  </div>
                </div>
                
                <div className="border rounded-md p-4">
                  <div className="text-sm font-medium text-muted-foreground mb-1">Sick Leave</div>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl font-bold">10</span>
                    <span className="text-sm text-muted-foreground">/ 10 days</span>
                  </div>
                </div>
                
                <div className="border rounded-md p-4">
                  <div className="text-sm font-medium text-muted-foreground mb-1">Earned Leave</div>
                  <div className="flex items-end gap-1">
                    <span className="text-2xl font-bold">15</span>
                    <span className="text-sm text-muted-foreground">/ 15 days</span>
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

export default FacultyAttendance;
