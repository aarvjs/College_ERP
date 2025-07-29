
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Clock, XCircle, CalendarDays, ArrowUpRight } from "lucide-react";

const Leave = () => {
  const [fromDate, setFromDate] = useState<Date | undefined>(new Date());
  const [toDate, setToDate] = useState<Date | undefined>(
    new Date(new Date().setDate(new Date().getDate() + 1))
  );
  
  const leaveHistory = [
    {
      id: "LV001",
      type: "Medical Leave",
      fromDate: "May 10, 2023",
      toDate: "May 12, 2023",
      days: 3,
      reason: "Fever and cold",
      appliedOn: "May 9, 2023",
      status: "approved",
      approvedBy: "Prof. Johnson",
      comments: "Medical certificate verified"
    },
    {
      id: "LV002",
      type: "Personal Leave",
      fromDate: "April 15, 2023",
      toDate: "April 16, 2023",
      days: 2,
      reason: "Family function",
      appliedOn: "April 10, 2023",
      status: "approved",
      approvedBy: "Prof. Wilson",
      comments: ""
    },
    {
      id: "LV003",
      type: "Academic Leave",
      fromDate: "March 20, 2023",
      toDate: "March 22, 2023",
      days: 3,
      reason: "Attending technical workshop",
      appliedOn: "March 15, 2023",
      status: "rejected",
      approvedBy: "Prof. Smith",
      comments: "Workshop dates clash with mid-semester exam"
    },
    {
      id: "LV004",
      type: "Medical Leave",
      fromDate: "February 5, 2023",
      toDate: "February 7, 2023",
      days: 3,
      reason: "Hospitalization for appendicitis",
      appliedOn: "February 3, 2023",
      status: "approved",
      approvedBy: "Prof. Davis",
      comments: "Medical emergency verified"
    },
  ];

  const pendingLeaves = [
    {
      id: "LV005",
      type: "Event Leave",
      fromDate: "May 25, 2023",
      toDate: "May 27, 2023",
      days: 3,
      reason: "Participating in inter-college hackathon",
      appliedOn: "May 20, 2023",
      status: "pending",
      comments: ""
    }
  ];

  const leaveBalance = {
    medical: { total: 15, used: 6, remaining: 9 },
    casual: { total: 10, used: 2, remaining: 8 },
    academic: { total: 5, used: 0, remaining: 5 }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>;
      case "pending":
        return <Badge className="bg-amber-500">Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-500">Rejected</Badge>;
      default:
        return null;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500 mr-2" />;
      case "pending":
        return <Clock className="h-4 w-4 text-amber-500 mr-2" />;
      case "rejected":
        return <XCircle className="h-4 w-4 text-red-500 mr-2" />;
      default:
        return null;
    }
  };

  return (
    <div className="container py-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Apply for Leave</CardTitle>
            <CardDescription>Submit a new leave application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="leaveType">Leave Type</Label>
                <Select>
                  <SelectTrigger id="leaveType">
                    <SelectValue placeholder="Select leave type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="medical">Medical Leave</SelectItem>
                    <SelectItem value="personal">Personal Leave</SelectItem>
                    <SelectItem value="academic">Academic Leave</SelectItem>
                    <SelectItem value="event">Event Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Number of Days</Label>
                <Input 
                  type="number" 
                  min="1"
                  value={fromDate && toDate 
                    ? Math.round((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24)) + 1 
                    : 1
                  }
                  readOnly
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>From Date</Label>
                <div className="border rounded-md p-4">
                  <Calendar
                    mode="single"
                    selected={fromDate}
                    onSelect={setFromDate}
                    className="mx-auto"
                    disabled={(date) => date < new Date()}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>To Date</Label>
                <div className="border rounded-md p-4">
                  <Calendar
                    mode="single"
                    selected={toDate}
                    onSelect={setToDate}
                    className="mx-auto"
                    disabled={(date) => fromDate ? date < fromDate : date < new Date()}
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Leave</Label>
              <Textarea id="reason" placeholder="Please provide detailed reason for your leave request" className="min-h-[100px]" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="attachment">Attachment (if any)</Label>
              <Input id="attachment" type="file" />
              <p className="text-sm text-muted-foreground">Upload medical certificate or relevant documents (PDF, JPG, PNG)</p>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end space-x-2">
            <Button variant="outline">Cancel</Button>
            <Button>Submit Application</Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Leave Balance</CardTitle>
            <CardDescription>Academic Year 2022-23</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Medical Leave</span>
                  <span className="font-medium">{leaveBalance.medical.remaining}/{leaveBalance.medical.total} days</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full" 
                    style={{ width: `${(leaveBalance.medical.remaining / leaveBalance.medical.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Casual Leave</span>
                  <span className="font-medium">{leaveBalance.casual.remaining}/{leaveBalance.casual.total} days</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: `${(leaveBalance.casual.remaining / leaveBalance.casual.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Academic Leave</span>
                  <span className="font-medium">{leaveBalance.academic.remaining}/{leaveBalance.academic.total} days</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full" 
                    style={{ width: `${(leaveBalance.academic.remaining / leaveBalance.academic.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <h3 className="font-medium text-sm">Pending Approvals</h3>
              {pendingLeaves.length > 0 ? (
                <div className="space-y-2">
                  {pendingLeaves.map((leave) => (
                    <div key={leave.id} className="border rounded-md p-3">
                      <div className="flex justify-between items-start">
                        <div className="font-medium">{leave.type}</div>
                        {getStatusBadge(leave.status)}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <CalendarDays className="h-3.5 w-3.5 mr-1" />
                        {leave.fromDate} to {leave.toDate} ({leave.days} days)
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="text-sm text-muted-foreground">Applied: {leave.appliedOn}</div>
                        <Button variant="ghost" size="sm" className="h-7 text-xs">
                          <ArrowUpRight className="h-3.5 w-3.5 mr-1" />
                          Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">No pending leave applications.</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="history" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="history">Leave History</TabsTrigger>
          <TabsTrigger value="policy">Leave Policy</TabsTrigger>
        </TabsList>
        
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Leave Application History</CardTitle>
              <CardDescription>Past and current leave applications</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Applied On</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Remarks</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...pendingLeaves, ...leaveHistory].map((leave) => (
                    <TableRow key={leave.id}>
                      <TableCell className="font-medium">{leave.id}</TableCell>
                      <TableCell>{leave.type}</TableCell>
                      <TableCell>
                        {leave.fromDate} to {leave.toDate}
                      </TableCell>
                      <TableCell>{leave.days}</TableCell>
                      <TableCell>{leave.appliedOn}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {getStatusIcon(leave.status)}
                          {getStatusBadge(leave.status)}
                        </div>
                      </TableCell>
                      <TableCell>{leave.comments || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="policy">
          <Card>
            <CardHeader>
              <CardTitle>Leave Policy</CardTitle>
              <CardDescription>Academic Year 2022-23</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-medium">General Guidelines</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>All leave applications must be submitted at least 3 days prior to the leave date, except for medical emergencies.</li>
                  <li>Students must maintain a minimum of 75% attendance in each course to be eligible for examinations.</li>
                  <li>For medical leaves exceeding 3 days, a valid medical certificate must be attached.</li>
                  <li>Academic leave for workshops, competitions, and other events requires prior approval from the department head.</li>
                </ul>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <h3 className="font-medium">Leave Types & Entitlement</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium">Medical Leave (15 days per academic year)</h4>
                    <p className="text-sm text-muted-foreground">For illness, medical treatment or emergencies. Medical certificate required for leaves exceeding 3 days.</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium">Casual Leave (10 days per academic year)</h4>
                    <p className="text-sm text-muted-foreground">For personal reasons, family events, or unforeseen circumstances. Maximum 3 consecutive days allowed.</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium">Academic Leave (5 days per academic year)</h4>
                    <p className="text-sm text-muted-foreground">For attending workshops, seminars, competitions, or academic events. Supporting documentation required.</p>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <h3 className="font-medium">Leave Approval Process</h3>
                <ol className="list-decimal pl-5 space-y-1 text-sm">
                  <li>Submit leave application through the student portal.</li>
                  <li>The application is reviewed by the class advisor.</li>
                  <li>For academic leaves, approval from the concerned department head is required.</li>
                  <li>Students will receive notification once the leave is approved or rejected.</li>
                  <li>In case of rejection, reasons will be provided in the remarks section.</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Leave;
