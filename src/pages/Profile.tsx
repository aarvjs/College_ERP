
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Phone, Mail, MapPin, Calendar, School, GraduationCap, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const Profile = () => {
  // Mock student data
  const student = {
    id: "23BCA015",
    name: "Vanshika Singh Parihar",
    course: "Bachlor in Computer Application",
    year: "2rd Year",
    semester: "4th Semester",
    section: "A",
    email: "vanshikasinghparihar@gmail.com",
    phone: "+91 8853619912",
    address: "Plot no.29 Sanjeev Nagar-2 Ahirwan , Kanpur",
    enrollmentDate: "August 2023",
    dateOfBirth: "15 Jan 2005",
    guardianName: "Vansh Parihar",
    guardianPhone: "+91 98765 43211",
    avatar: null, // No avatar set, will use fallback
    totalAttendance: 87,
    academicDetails: {
      batch: "2023-2026",
      department: "Computer Science ",
      admissionType: "Regular",
      CRN: "23BCA084",
      universityRegNumber: "23071001992",
    }
  };

  // Helper to determine the color based on the percentage
  const getProgressColorClass = (value: number) => {
    if (value < 75) return "bg-destructive";
    if (value < 85) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Student Profile</h1>
        <Button variant="outline" size="sm">
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center justify-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src="" alt={student.name} />
                <AvatarFallback className="bg-accent/10 text-accent text-xl">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <h2 className="text-xl font-semibold text-center">{student.name}</h2>
              <p className="text-sm text-muted-foreground mb-2">{student.id}</p>
              
              <Badge variant="outline" className="mb-4">
                {student.year} | {student.section}
              </Badge>
              
              <div className="w-full space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="ml-1 truncate">{student.email}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="ml-1">{student.phone}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">DOB:</span>
                  <span className="ml-1">{student.dateOfBirth}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <User className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Guardian:</span>
                  <span className="ml-1">{student.guardianName}</span>
                </div>
              </div>

              <Separator className="my-4" />
              
              <div className="w-full">
                <div className="mb-2 flex justify-between items-center">
                  <span className="text-sm font-medium">Overall Attendance</span>
                  <span className={cn(
                    "text-sm",
                    student.totalAttendance < 75 ? "text-destructive" : 
                    student.totalAttendance < 85 ? "text-yellow-500" : "text-green-500"
                  )}>
                    {student.totalAttendance}%
                  </span>
                </div>
                <Progress
                  value={student.totalAttendance}
                  className={cn("h-2", getProgressColorClass(student.totalAttendance))}
                />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Details Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>Complete academic and personal details</CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="academic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="academic">Academic</TabsTrigger>
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>
              
              <TabsContent value="academic" className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Program</h3>
                    <p className="text-sm">{student.course}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Batch</h3>
                    <p className="text-sm">{student.academicDetails.batch}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Department</h3>
                    <p className="text-sm">{student.academicDetails.department}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Current Semester</h3>
                    <p className="text-sm">{student.semester}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Roll Number</h3>
                    <p className="text-sm">{student.academicDetails.CRN}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">University Reg. No.</h3>
                    <p className="text-sm">{student.academicDetails.universityRegNumber}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Admission Type</h3>
                    <p className="text-sm">{student.academicDetails.admissionType}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Enrollment Date</h3>
                    <p className="text-sm">{student.enrollmentDate}</p>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex items-center space-x-4">
                  <GraduationCap className="w-8 h-8 text-accent" />
                  <div>
                    <h3 className="text-sm font-medium">Academic Standing</h3>
                    <p className="text-sm text-muted-foreground">Good Standing - No Academic Warnings</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="personal" className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Full Name</h3>
                    <p className="text-sm">{student.name}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Date of Birth</h3>
                    <p className="text-sm">{student.dateOfBirth}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Email Address</h3>
                    <p className="text-sm">{student.email}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Phone Number</h3>
                    <p className="text-sm">{student.phone}</p>
                  </div>
                  
                  <div className="space-y-1.5 md:col-span-2">
                    <h3 className="text-sm font-medium text-muted-foreground">Address</h3>
                    <p className="text-sm">{student.address}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Guardian Name</h3>
                    <p className="text-sm">{student.guardianName}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Guardian Phone</h3>
                    <p className="text-sm">{student.guardianPhone}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="documents" className="space-y-4 pt-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center">
                      <Shield className="w-5 h-5 text-accent mr-3" />
                      <div>
                        <p className="text-sm font-medium">ID Card</p>
                        <p className="text-xs text-muted-foreground">Student identification card</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center">
                      <School className="w-5 h-5 text-accent mr-3" />
                      <div>
                        <p className="text-sm font-medium">Certificates</p>
                        <p className="text-xs text-muted-foreground">Academic certificates</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-accent mr-3" />
                      <div>
                        <p className="text-sm font-medium">Address Proof</p>
                        <p className="text-xs text-muted-foreground">Residential proof documents</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
