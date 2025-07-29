
import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Home, Bed, Coffee, Users, AlertCircle, CheckCircle, 
  Clock, ShowerHead, Wifi, Utensils 
} from "lucide-react";

const Hostel = () => {
  const hostelInfo = {
    name: "University Residence Hall - Block A",
    roomNumber: "A-203",
    floor: "2nd Floor",
    type: "Double Sharing",
    allocatedFrom: "August 1, 2022",
    allocatedTo: "May 31, 2023",
    status: "active",
    facilities: ["Wi-Fi", "Hot Water", "Laundry", "Mess", "Common Room"],
    roommates: [
      {
        id: "RM001",
        name: "John Doe",
        course: "B.Tech Computer Science",
        photo: "/placeholder.svg"
      }
    ]
  };

  const feeDetails = {
    semester: "Spring 2023",
    roomFee: 25000,
    messFee: 20000,
    amenitiesFee: 5000,
    total: 50000,
    paid: 50000,
    due: 0,
    paymentHistory: [
      {
        id: "HST001",
        date: "January 15, 2023",
        amount: 30000,
        type: "Hostel Fee",
        status: "paid"
      },
      {
        id: "HST002",
        date: "February 10, 2023",
        amount: 20000,
        type: "Mess Fee",
        status: "paid"
      }
    ]
  };

  const attendanceLog = [
    { date: "May 15, 2023", checkIn: "08:30 PM", checkOut: "06:45 AM", status: "present" },
    { date: "May 14, 2023", checkIn: "09:15 PM", checkOut: "07:00 AM", status: "present" },
    { date: "May 13, 2023", checkIn: "10:00 PM", checkOut: "06:30 AM", status: "present" },
    { date: "May 12, 2023", checkIn: "--", checkOut: "--", status: "absent" },
    { date: "May 11, 2023", checkIn: "08:45 PM", checkOut: "06:50 AM", status: "present" },
  ];

  const complaints = [
    { 
      id: "COMP001", 
      date: "May 10, 2023", 
      issue: "Faulty Light in Room", 
      status: "resolved", 
      resolvedDate: "May 12, 2023" 
    },
    { 
      id: "COMP002", 
      date: "April 28, 2023", 
      issue: "Water Heater Not Working", 
      status: "pending" 
    },
    { 
      id: "COMP003", 
      date: "April 15, 2023", 
      issue: "Wi-Fi Connectivity Issues", 
      status: "resolved", 
      resolvedDate: "April 18, 2023" 
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Active</Badge>;
      case "pending":
        return <Badge className="bg-amber-500">Pending</Badge>;
      case "resolved":
        return <Badge className="bg-green-500">Resolved</Badge>;
      case "paid":
        return <Badge className="bg-green-500">Paid</Badge>;
      case "due":
        return <Badge className="bg-amber-500">Due</Badge>;
      case "present":
        return <Badge className="bg-green-500">Present</Badge>;
      case "absent":
        return <Badge className="bg-red-500">Absent</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="container py-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>Room Details</CardTitle>
                <CardDescription>Your current hostel accommodation</CardDescription>
              </div>
              {getStatusBadge(hostelInfo.status)}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <Home className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Hostel</div>
                  <div className="text-sm text-muted-foreground">{hostelInfo.name}</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Bed className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Room Number</div>
                  <div className="text-sm text-muted-foreground">{hostelInfo.roomNumber}, {hostelInfo.floor}</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Room Type</div>
                  <div className="text-sm text-muted-foreground">{hostelInfo.type}</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="font-medium">Allocation Period</div>
                  <div className="text-sm text-muted-foreground">
                    {hostelInfo.allocatedFrom} to {hostelInfo.allocatedTo}
                  </div>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div>
              <h3 className="font-medium mb-3">Available Facilities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                <Badge variant="outline" className="flex items-center justify-center p-2">
                  <Wifi className="h-4 w-4 mr-1" /> Wi-Fi
                </Badge>
                <Badge variant="outline" className="flex items-center justify-center p-2">
                  <ShowerHead className="h-4 w-4 mr-1" /> Hot Water
                </Badge>
                <Badge variant="outline" className="flex items-center justify-center p-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-1">
                    <path d="M4 2v20" /><path d="M4 10h8" /><path d="M8 16h.01" /><path d="M20 2v20" /><path d="M12 10h8" /><path d="M16 16h.01" />
                  </svg> Laundry
                </Badge>
                <Badge variant="outline" className="flex items-center justify-center p-2">
                  <Utensils className="h-4 w-4 mr-1" /> Mess
                </Badge>
                <Badge variant="outline" className="flex items-center justify-center p-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-1">
                    <rect width="16" height="12" x="4" y="4" rx="2" /><line x1="2" x2="22" y1="20" y2="20" />
                  </svg> Common Room
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Roommate Details</CardTitle>
            <CardDescription>People sharing your room</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {hostelInfo.roommates.map((roommate) => (
              <div key={roommate.id} className="flex items-center space-x-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={roommate.photo} alt={roommate.name} />
                  <AvatarFallback>{roommate.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{roommate.name}</div>
                  <div className="text-sm text-muted-foreground">{roommate.course}</div>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <Coffee className="h-4 w-4 mr-2" />
              Send a Message
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="attendance" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="attendance">Attendance Log</TabsTrigger>
          <TabsTrigger value="payments">Fee Details</TabsTrigger>
          <TabsTrigger value="complaints">Complaints</TabsTrigger>
        </TabsList>
        
        <TabsContent value="attendance">
          <Card>
            <CardHeader>
              <CardTitle>Hostel Attendance</CardTitle>
              <CardDescription>Your recent check-in and check-out records</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Check-in Time</TableHead>
                    <TableHead>Check-out Time</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceLog.map((log, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{log.date}</TableCell>
                      <TableCell>{log.checkIn}</TableCell>
                      <TableCell>{log.checkOut}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {log.status === "present" ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          )}
                          {getStatusBadge(log.status)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Hostel Fee Details</CardTitle>
              <CardDescription>Current semester: {feeDetails.semester}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 flex flex-col items-center justify-center">
                    <div className="text-xl font-bold">₹{feeDetails.roomFee.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground mt-1">Room Fee</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 flex flex-col items-center justify-center">
                    <div className="text-xl font-bold">₹{feeDetails.messFee.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground mt-1">Mess Fee</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 flex flex-col items-center justify-center">
                    <div className="text-xl font-bold">₹{feeDetails.amenitiesFee.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground mt-1">Amenities Fee</div>
                  </CardContent>
                </Card>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="font-medium">Payment History</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {feeDetails.paymentHistory.map((payment) => (
                      <TableRow key={payment.id}>
                        <TableCell className="font-medium">{payment.id}</TableCell>
                        <TableCell>{payment.date}</TableCell>
                        <TableCell>{payment.type}</TableCell>
                        <TableCell>₹{payment.amount.toLocaleString()}</TableCell>
                        <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="complaints">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Complaints & Maintenance</CardTitle>
                <CardDescription>Track the status of your reported issues</CardDescription>
              </div>
              <Button size="sm">
                Report New Issue
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date Reported</TableHead>
                    <TableHead>Issue</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Resolved Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {complaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium">{complaint.id}</TableCell>
                      <TableCell>{complaint.date}</TableCell>
                      <TableCell>{complaint.issue}</TableCell>
                      <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                      <TableCell>{complaint.resolvedDate || "Pending"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Hostel;
