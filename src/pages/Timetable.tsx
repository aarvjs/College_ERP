
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";

const TimetableCard = ({ day, schedule }: { day: string; schedule: Array<{ time: string; subject: string; teacher: string; room: string }> }) => {
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">{day}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {schedule.map((item, index) => (
            <div key={index} className="flex justify-between border-b last:border-0 py-2">
              <div className="font-medium w-20">{item.time}</div>
              <div className="flex-1 px-2">
                <div className="font-medium">{item.subject}</div>
                <div className="text-sm text-muted-foreground">{item.teacher}</div>
              </div>
              <div className="text-right text-sm text-muted-foreground w-16">{item.room}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const Timetable = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  // Sample schedules for each day
  const weeklySchedule = {
    Monday: [
      { time: "08:00-09:00", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101" },
      { time: "09:15-10:15", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 2" },
      { time: "10:30-11:30", subject: "Computer Science", teacher: "Prof. Davis", room: "Lab 5" },
      { time: "12:30-01:30", subject: "English", teacher: "Ms. Wilson", room: "Room 105" },
    ],
    Tuesday: [
      { time: "08:00-09:00", subject: "Chemistry", teacher: "Dr. Brown", room: "Lab 1" },
      { time: "09:15-10:15", subject: "Biology", teacher: "Dr. Miller", room: "Lab 3" },
      { time: "10:30-11:30", subject: "History", teacher: "Prof. Taylor", room: "Room 202" },
      { time: "12:30-01:30", subject: "Geography", teacher: "Mr. Anderson", room: "Room 107" },
    ],
    Wednesday: [
      { time: "08:00-09:00", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101" },
      { time: "09:15-10:15", subject: "Computer Science", teacher: "Prof. Davis", room: "Lab 5" },
      { time: "10:30-11:30", subject: "Physics Lab", teacher: "Dr. Johnson", room: "Lab 2" },
      { time: "12:30-01:30", subject: "Library", teacher: "Ms. Clark", room: "Library" },
    ],
    Thursday: [
      { time: "08:00-09:00", subject: "English", teacher: "Ms. Wilson", room: "Room 105" },
      { time: "09:15-10:15", subject: "Mathematics", teacher: "Dr. Smith", room: "Room 101" },
      { time: "10:30-11:30", subject: "Geography", teacher: "Mr. Anderson", room: "Room 107" },
      { time: "12:30-01:30", subject: "Chemistry Lab", teacher: "Dr. Brown", room: "Lab 1" },
    ],
    Friday: [
      { time: "08:00-09:00", subject: "History", teacher: "Prof. Taylor", room: "Room 202" },
      { time: "09:15-10:15", subject: "Biology", teacher: "Dr. Miller", room: "Lab 3" },
      { time: "10:30-11:30", subject: "Physics", teacher: "Dr. Johnson", room: "Lab 2" },
      { time: "12:30-01:30", subject: "Computer Science", teacher: "Prof. Davis", room: "Lab 5" },
    ],
    Saturday: [
      { time: "09:00-11:00", subject: "Extra Mathematics", teacher: "Dr. Smith", room: "Room 101" },
      { time: "11:15-01:15", subject: "Sports", teacher: "Coach Thomas", room: "Field" },
    ],
    Sunday: [],
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div className="container py-6 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="md:w-1/3">
          <Card>
            <CardHeader>
              <CardTitle>Class Schedule</CardTitle>
              <CardDescription>View your weekly timetable</CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
        
        <div className="md:w-2/3">
          <Tabs defaultValue="weekly" className="w-full">
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="weekly">Weekly View</TabsTrigger>
                <TabsTrigger value="daily">Daily View</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="weekly" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {days.filter(day => weeklySchedule[day as keyof typeof weeklySchedule].length > 0).map((day, i) => (
                  <TimetableCard 
                    key={i} 
                    day={day} 
                    schedule={weeklySchedule[day as keyof typeof weeklySchedule]} 
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="daily">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {date ? new Intl.DateTimeFormat('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(date) : "Select a date"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {date ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Time</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead>Teacher</TableHead>
                          <TableHead className="text-right">Room</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {weeklySchedule[new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date) as keyof typeof weeklySchedule]?.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.time}</TableCell>
                            <TableCell>{item.subject}</TableCell>
                            <TableCell>{item.teacher}</TableCell>
                            <TableCell className="text-right">{item.room}</TableCell>
                          </TableRow>
                        )) || (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center py-6">
                              No classes scheduled for this day
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="text-center py-4">Please select a date to view the schedule</div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Timetable;
