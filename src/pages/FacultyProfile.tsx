
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Phone, Mail, MapPin, Calendar, School, GraduationCap, FileText, Award } from "lucide-react";

const FacultyProfile = () => {
  // Mock faculty data
  const faculty = {
    id: "FAC987654",
    name: "Dr. Priya Verma",
    department: "Computer Science & Engineering",
    designation: "Associate Professor",
    joiningDate: "June 2018",
    email: "priya.verma@example.edu",
    phone: "+91 87654 32109",
    address: "456 Faculty Quarters, Tech City, India",
    dateOfBirth: "12 Mar 1982",
    education: [
      { degree: "Ph.D in Computer Science", university: "Indian Institute of Technology", year: "2016" },
      { degree: "M.Tech in Computer Science", university: "National Institute of Technology", year: "2010" },
      { degree: "B.Tech in Computer Science", university: "University of Delhi", year: "2008" },
    ],
    expertise: ["Machine Learning", "Data Structures", "Computer Networks", "Database Systems"],
    avatar: null, // No avatar set, will use fallback
    researchPublications: 15,
    yearsOfExperience: 7,
    facultyDetails: {
      employeeId: "EMP-CS-2018-042",
      aadhaarNumber: "XXXX-XXXX-7890",
      panNumber: "ABCTY1234Z",
      bankAccountNumber: "XXXXXXXX4567",
      iqacScore: 92,
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Faculty Profile</h1>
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
                <AvatarImage src="" alt={faculty.name} />
                <AvatarFallback className="bg-accent/10 text-accent text-xl">
                  {faculty.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <h2 className="text-xl font-semibold text-center">{faculty.name}</h2>
              <p className="text-sm text-muted-foreground mb-2">{faculty.id}</p>
              
              <Badge variant="outline" className="mb-4">
                {faculty.designation}
              </Badge>
              
              <div className="w-full space-y-3">
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="ml-1 truncate">{faculty.email}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="ml-1">{faculty.phone}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">DOB:</span>
                  <span className="ml-1">{faculty.dateOfBirth}</span>
                </div>
                
                <div className="flex items-center text-sm">
                  <User className="w-4 h-4 mr-2 text-accent" />
                  <span className="text-muted-foreground">Department:</span>
                  <span className="ml-1">{faculty.department}</span>
                </div>
              </div>

              <Separator className="my-4" />
              
              <div className="w-full">
                <div className="text-sm font-medium mb-2">Areas of Expertise</div>
                <div className="flex flex-wrap gap-2">
                  {faculty.expertise.map((area, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Details Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Faculty Information</CardTitle>
            <CardDescription>Professional and personal details</CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="professional" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="professional">Professional</TabsTrigger>
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="publications">Publications</TabsTrigger>
              </TabsList>
              
              <TabsContent value="professional" className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Designation</h3>
                    <p className="text-sm">{faculty.designation}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Department</h3>
                    <p className="text-sm">{faculty.department}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Employee ID</h3>
                    <p className="text-sm">{faculty.facultyDetails.employeeId}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Joining Date</h3>
                    <p className="text-sm">{faculty.joiningDate}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Years of Experience</h3>
                    <p className="text-sm">{faculty.yearsOfExperience} years</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">IQAC Score</h3>
                    <p className="text-sm">{faculty.facultyDetails.iqacScore}/100</p>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">Education</h3>
                  <div className="space-y-3">
                    {faculty.education.map((edu, index) => (
                      <div key={index} className="flex items-start">
                        <GraduationCap className="w-5 h-5 mr-2 text-accent mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">{edu.degree}</p>
                          <p className="text-xs text-muted-foreground">{edu.university}, {edu.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="personal" className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Full Name</h3>
                    <p className="text-sm">{faculty.name}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Date of Birth</h3>
                    <p className="text-sm">{faculty.dateOfBirth}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Email Address</h3>
                    <p className="text-sm">{faculty.email}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Phone Number</h3>
                    <p className="text-sm">{faculty.phone}</p>
                  </div>
                  
                  <div className="space-y-1.5 md:col-span-2">
                    <h3 className="text-sm font-medium text-muted-foreground">Address</h3>
                    <p className="text-sm">{faculty.address}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">Aadhaar Number</h3>
                    <p className="text-sm">{faculty.facultyDetails.aadhaarNumber}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium text-muted-foreground">PAN Number</h3>
                    <p className="text-sm">{faculty.facultyDetails.panNumber}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="publications" className="space-y-4 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium">Research Publications</h3>
                    <p className="text-xs text-muted-foreground">Total: {faculty.researchPublications}</p>
                  </div>
                  <Button variant="outline" size="sm">Add New</Button>
                </div>
                
                <div className="grid gap-4">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <h4 className="text-sm font-medium">Machine Learning for Educational Systems: A Survey</h4>
                        <p className="text-xs text-muted-foreground">International Journal of Computer Science (2023)</p>
                      </div>
                      <Badge>Journal</Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <h4 className="text-sm font-medium">Adaptive Learning Systems using Neural Networks</h4>
                        <p className="text-xs text-muted-foreground">IEEE Conference on Educational Technology (2022)</p>
                      </div>
                      <Badge>Conference</Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between">
                      <div>
                        <h4 className="text-sm font-medium">Data Mining Applications in Higher Education</h4>
                        <p className="text-xs text-muted-foreground">ACM Transactions on Educational Technology (2021)</p>
                      </div>
                      <Badge>Journal</Badge>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">View All Publications</Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FacultyProfile;
