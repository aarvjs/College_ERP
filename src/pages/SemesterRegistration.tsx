
import React from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { CalendarPlus, Check } from "lucide-react";

const SemesterRegistration = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Registration Submitted",
      description: "Your semester registration has been submitted successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Semester Registration</h1>
          <p className="text-muted-foreground">
            Register for the upcoming semester courses and activities
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <CalendarPlus className="h-5 w-5 text-accent" />
          <span className="text-sm font-medium">
            Registration Deadline: June 15, 2024
          </span>
        </div>
      </div>

      <Tabs defaultValue="courses" className="w-full">
        <TabsList className="w-full sm:w-auto grid grid-cols-3 mb-4">
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course Selection</CardTitle>
              <CardDescription>
                Select your courses for the upcoming semester
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="major">Major</Label>
                      <Input id="major" placeholder="e.g. Computer Science" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="minor">Minor (Optional)</Label>
                      <Input id="minor" placeholder="e.g. Mathematics" />
                    </div>
                  </div>

                  <Separator />
                  
                  <div className="space-y-3">
                    <Label>Core Courses</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="course1" className="rounded" />
                        <Label htmlFor="course1">CS 101: Introduction to Programming</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="course2" className="rounded" />
                        <Label htmlFor="course2">CS 201: Data Structures</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="course3" className="rounded" />
                        <Label htmlFor="course3">MATH 101: Calculus I</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="course4" className="rounded" />
                        <Label htmlFor="course4">ENG 101: Technical Writing</Label>
                      </div>
                    </div>
                  </div>

                  <Separator />
                  
                  <div className="space-y-3">
                    <Label>Elective Courses</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="elective1" className="rounded" />
                        <Label htmlFor="elective1">ART 101: Introduction to Digital Art</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="elective2" className="rounded" />
                        <Label htmlFor="elective2">PSYCH 101: Introduction to Psychology</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="elective3" className="rounded" />
                        <Label htmlFor="elective3">HIST 101: World History</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="elective4" className="rounded" />
                        <Label htmlFor="elective4">BUS 101: Business Fundamentals</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="special-requests">Special Requests</Label>
                    <Textarea id="special-requests" placeholder="Any special requests or accommodations needed" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit">
                    <Check className="mr-2 h-4 w-4" />
                    Submit Course Selection
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Extracurricular Activities</CardTitle>
              <CardDescription>
                Select additional activities for the upcoming semester
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>Sports</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport1" className="rounded" />
                        <Label htmlFor="sport1">Basketball</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport2" className="rounded" />
                        <Label htmlFor="sport2">Soccer</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport3" className="rounded" />
                        <Label htmlFor="sport3">Swimming</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport4" className="rounded" />
                        <Label htmlFor="sport4">Tennis</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport5" className="rounded" />
                        <Label htmlFor="sport5">Volleyball</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="sport6" className="rounded" />
                        <Label htmlFor="sport6">Badminton</Label>
                      </div>
                    </div>
                  </div>

                  <Separator />
                  
                  <div className="space-y-3">
                    <Label>Clubs</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club1" className="rounded" />
                        <Label htmlFor="club1">Debate Club</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club2" className="rounded" />
                        <Label htmlFor="club2">Coding Club</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club3" className="rounded" />
                        <Label htmlFor="club3">Photography Club</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club4" className="rounded" />
                        <Label htmlFor="club4">Music Club</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club5" className="rounded" />
                        <Label htmlFor="club5">Art Club</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="club6" className="rounded" />
                        <Label htmlFor="club6">Drama Club</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="other-activities">Other Activities</Label>
                    <Textarea id="other-activities" placeholder="Any other activities you're interested in" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit">
                    <Check className="mr-2 h-4 w-4" />
                    Submit Activity Selection
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Study Preferences</CardTitle>
              <CardDescription>
                Set your preferences for the upcoming semester
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="study-mode">Preferred Study Mode</Label>
                      <select id="study-mode" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <option value="on-campus">On-Campus</option>
                        <option value="online">Online</option>
                        <option value="hybrid">Hybrid</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="preferred-days">Preferred Days</Label>
                      <select id="preferred-days" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <option value="weekdays">Weekdays only</option>
                        <option value="weekend">Weekends included</option>
                        <option value="evening">Evening classes</option>
                      </select>
                    </div>
                  </div>

                  <Separator />
                  
                  <div className="space-y-2">
                    <Label>Time Preferences</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="time1" className="rounded" />
                        <Label htmlFor="time1">Morning (8am - 12pm)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="time2" className="rounded" />
                        <Label htmlFor="time2">Afternoon (12pm - 4pm)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" id="time3" className="rounded" />
                        <Label htmlFor="time3">Evening (4pm - 8pm)</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="accomodations">Accommodations Needed</Label>
                    <Textarea id="accomodations" placeholder="Any accommodations or special requirements" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit">
                    <Check className="mr-2 h-4 w-4" />
                    Save Preferences
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SemesterRegistration;
