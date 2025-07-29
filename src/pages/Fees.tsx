
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, AlertCircle, CreditCard, Receipt, Calendar, Download } from "lucide-react";

const Fees = () => {
  const currentSemesterFees = {
    total: 85000,
    paid: 55000,
    due: 30000,
    deadline: "June 30, 2023",
    paymentHistory: [
      {
        id: "P001",
        date: "April 15, 2023",
        amount: 30000,
        mode: "Online Transfer",
        status: "success",
        receipt: "REC0001.pdf"
      },
      {
        id: "P002",
        date: "May 20, 2023",
        amount: 25000,
        mode: "Credit Card",
        status: "success",
        receipt: "REC0002.pdf"
      }
    ]
  };

  const scholarshipDetails = {
    type: "Merit Scholarship",
    amount: 20000,
    status: "approved",
    awardedDate: "March 10, 2023"
  };

  const previousSemesters = [
    {
      id: "S001",
      semester: "Fall 2022",
      totalFees: 80000,
      paid: 80000,
      scholarship: 15000,
      status: "paid"
    },
    {
      id: "S002",
      semester: "Spring 2022",
      totalFees: 75000,
      paid: 75000,
      scholarship: 10000,
      status: "paid"
    },
    {
      id: "S003",
      semester: "Fall 2021",
      totalFees: 75000,
      paid: 75000,
      scholarship: 0,
      status: "paid"
    }
  ];

  const upcomingPayments = [
    {
      id: "UP001",
      description: "Hostel Fee",
      amount: 15000,
      deadline: "July 15, 2023"
    },
    {
      id: "UP002",
      description: "Laboratory Fee",
      amount: 5000,
      deadline: "July 5, 2023"
    }
  ];

  // Calculate payment completion percentage
  const paymentPercentage = Math.round((currentSemesterFees.paid / currentSemesterFees.total) * 100);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return <Badge className="bg-green-500">Successful</Badge>;
      case "pending":
        return <Badge className="bg-amber-500">Pending</Badge>;
      case "failed":
        return <Badge className="bg-red-500">Failed</Badge>;
      case "paid":
        return <Badge className="bg-green-500">Paid</Badge>;
      case "due":
        return <Badge className="bg-amber-500">Due</Badge>;
      case "overdue":
        return <Badge className="bg-red-500">Overdue</Badge>;
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>;
      case "processing":
        return <Badge className="bg-blue-500">Processing</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="container py-6 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Current Semester Fees</CardTitle>
            <CardDescription>Spring Semester 2023</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Payment Progress</span>
                <span className="font-medium">{paymentPercentage}% Complete</span>
              </div>
              <Progress value={paymentPercentage} className="h-2" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold">₹{currentSemesterFees.total.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground mt-1">Total Fees</div>
                </CardContent>
              </Card>
              
              <Card className="bg-green-50 dark:bg-green-900/20">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ₹{currentSemesterFees.paid.toLocaleString()}
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400 mt-1">Paid Amount</div>
                </CardContent>
              </Card>
              
              <Card className="bg-amber-50 dark:bg-amber-900/20">
                <CardContent className="p-4 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    ₹{currentSemesterFees.due.toLocaleString()}
                  </div>
                  <div className="text-sm text-amber-600 dark:text-amber-400 mt-1">Due Amount</div>
                </CardContent>
              </Card>
            </div>
            
            <div className="flex items-center justify-between border rounded-md p-4 bg-muted/50">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-muted-foreground" />
                <div>
                  <div className="text-sm font-medium">Payment Deadline</div>
                  <div className="text-sm text-muted-foreground">{currentSemesterFees.deadline}</div>
                </div>
              </div>
              <Button className="ml-auto">Pay Now</Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>Scholarship</CardTitle>
                <CardDescription>Merit-based scholarship</CardDescription>
              </div>
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border rounded-md p-4 bg-muted/50">
              <div className="text-sm font-medium">{scholarshipDetails.type}</div>
              <div className="text-2xl font-bold mt-1">₹{scholarshipDetails.amount.toLocaleString()}</div>
              <div className="flex items-center justify-between mt-2">
                <div className="text-sm text-muted-foreground">Status:</div>
                {getStatusBadge(scholarshipDetails.status)}
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                Awarded on: {scholarshipDetails.awardedDate}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm font-medium">Upcoming Payments</div>
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="border rounded-md p-3 flex justify-between items-center">
                  <div>
                    <div className="font-medium">{payment.description}</div>
                    <div className="text-sm text-muted-foreground">Due: {payment.deadline}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">₹{payment.amount.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="history">
            <Receipt className="mr-2 h-4 w-4" />
            Payment History
          </TabsTrigger>
          <TabsTrigger value="previous">
            <CreditCard className="mr-2 h-4 w-4" />
            Previous Semesters
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Current Semester Payment History</CardTitle>
              <CardDescription>Spring Semester 2023</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Payment Mode</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentSemesterFees.paymentHistory.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>₹{payment.amount.toLocaleString()}</TableCell>
                      <TableCell>{payment.mode}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {payment.status === "success" ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : payment.status === "pending" ? (
                            <Clock className="h-4 w-4 text-amber-500 mr-2" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          )}
                          {getStatusBadge(payment.status)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="previous">
          <Card>
            <CardHeader>
              <CardTitle>Previous Semesters</CardTitle>
              <CardDescription>Your payment history for past semesters</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Semester</TableHead>
                    <TableHead>Total Fees</TableHead>
                    <TableHead>Scholarship</TableHead>
                    <TableHead>Amount Paid</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previousSemesters.map((semester) => (
                    <TableRow key={semester.id}>
                      <TableCell className="font-medium">{semester.semester}</TableCell>
                      <TableCell>₹{semester.totalFees.toLocaleString()}</TableCell>
                      <TableCell>
                        {semester.scholarship > 0 
                          ? `₹${semester.scholarship.toLocaleString()}` 
                          : "No scholarship"}
                      </TableCell>
                      <TableCell>₹{semester.paid.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(semester.status)}</TableCell>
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

export default Fees;
