
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format, isToday } from "date-fns";
import { 
  Calendar as CalendarIcon, 
  UserCheck, 
  Clock, 
  AlertTriangle, 
  Check, 
  X,
  CalendarDays
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const FacultyMyAttendance = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null);
  const [attendanceStatus, setAttendanceStatus] = useState<"not_checked_in" | "checked_in" | "checked_out">("not_checked_in");
  
  // Mock attendance data - in a real app this would come from an API
  const attendanceHistory = [
    { date: "2023-05-02", day: "Monday", status: "Present", timeIn: "8:30 AM", timeOut: "4:30 PM" },
    { date: "2023-05-03", day: "Tuesday", status: "Present", timeIn: "8:45 AM", timeOut: "4:15 PM" },
    { date: "2023-05-04", day: "Wednesday", status: "Present", timeIn: "8:50 AM", timeOut: "4:30 PM" },
    { date: "2023-05-05", day: "Thursday", status: "Absent", timeIn: "-", timeOut: "-" },
    { date: "2023-05-06", day: "Friday", status: "Present", timeIn: "8:30 AM", timeOut: "4:00 PM" },
    { date: "2023-05-09", day: "Monday", status: "Present", timeIn: "8:40 AM", timeOut: "4:30 PM" },
    { date: "2023-05-10", day: "Tuesday", status: "Present", timeIn: "8:30 AM", timeOut: "4:15 PM" },
  ];

  // Load today's attendance status on component mount (simulate API call)
  useEffect(() => {
    // This would normally be an API call to fetch today's status
    const mockFetchTodayAttendance = () => {
      // For demo purposes, randomly decide if user is already checked in
      const randomStatus = Math.floor(Math.random() * 3);
      if (randomStatus === 1) {
        const inTime = `${8 + Math.floor(Math.random() * 2)}:${30 + Math.floor(Math.random() * 30)} AM`;
        setCheckInTime(inTime);
        setAttendanceStatus("checked_in");
      } else if (randomStatus === 2) {
        const inTime = `${8 + Math.floor(Math.random() * 2)}:${30 + Math.floor(Math.random() * 30)} AM`;
        const outTime = `${4 + Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 60)} PM`;
        setCheckInTime(inTime);
        setCheckOutTime(outTime);
        setAttendanceStatus("checked_out");
      }
    };
    
    mockFetchTodayAttendance();
  }, []);

  const handleCheckIn = () => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckInTime(currentTime);
    setAttendanceStatus("checked_in");
    
    toast({
      title: "Checked in successfully",
      description: `You have checked in at ${currentTime}`,
    });
  };

  const handleCheckOut = () => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCheckOutTime(currentTime);
    setAttendanceStatus("checked_out");
    
    toast({
      title: "Checked out successfully",
      description: `You have checked out at ${currentTime}`,
    });
  };

  return (
    <div className="space-y-6">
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
          <CardTitle className="text-lg">Today's Attendance</CardTitle>
          <CardDescription>
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-center">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span>Current Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Status:</span>
                {attendanceStatus === "not_checked_in" && (
                  <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                    Not Checked In
                  </Badge>
                )}
                {attendanceStatus === "checked_in" && (
                  <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    Checked In at {checkInTime}
                  </Badge>
                )}
                {attendanceStatus === "checked_out" && (
                  <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    Completed ({checkInTime} - {checkOutTime})
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleCheckIn} 
                disabled={attendanceStatus !== "not_checked_in"} 
                className="w-32"
              >
                <UserCheck className="w-4 h-4 mr-2" />
                Check In
              </Button>
              <Button 
                variant={attendanceStatus === "checked_in" ? "default" : "outline"}
                onClick={handleCheckOut} 
                disabled={attendanceStatus !== "checked_in"} 
                className="w-32"
              >
                <Check className="w-4 h-4 mr-2" />
                Check Out
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Date Selection</CardTitle>
            <CardDescription>View attendance for specific dates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(date) => setDate(date || new Date())}
                className="border rounded-md"
              />
              <div className="mt-4 w-full">
                <p className="text-sm font-medium mb-2">Selected Date Status:</p>
                {isToday(date) ? (
                  <div className="text-sm">
                    {attendanceStatus === "not_checked_in" && "Not checked in yet"}
                    {attendanceStatus === "checked_in" && `Checked in at ${checkInTime}`}
                    {attendanceStatus === "checked_out" && `${checkInTime} - ${checkOutTime}`}
                  </div>
                ) : (
                  <div className="text-sm">
                    {/* Simulating status lookup for the selected date */}
                    {format(date, "yyyy-MM-dd") === "2023-05-05" ? (
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive">Absent</Badge>
                        <span>No attendance recorded</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Badge variant="default">Present</Badge>
                        <span>8:40 AM - 4:30 PM</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <CalendarDays className="w-5 h-5 mr-2 text-accent" />
              Attendance Summary
            </CardTitle>
            <CardDescription>Recent attendance history</CardDescription>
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
              <h3 className="text-sm font-medium mb-2">Recent Attendance</h3>
              
              <div className="overflow-auto max-h-[300px] border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Day</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Time In</TableHead>
                      <TableHead>Time Out</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceHistory.map((record, index) => (
                      <TableRow key={index}>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>{record.day}</TableCell>
                        <TableCell>
                          <Badge variant={record.status === "Present" ? "default" : "destructive"}>
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{record.timeIn}</TableCell>
                        <TableCell>{record.timeOut}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
    </div>
  );
};

export default FacultyMyAttendance;
