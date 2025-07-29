
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, AlertTriangle, Clock, Download, CreditCard } from "lucide-react";

const Fines = () => {
  const currentFines = [
    {
      id: "F001",
      date: "May 10, 2023",
      category: "Library",
      reason: "Late book return (7 days)",
      amount: 350,
      status: "unpaid",
      dueDate: "May 25, 2023"
    },
    {
      id: "F002",
      date: "May 15, 2023",
      category: "Lab Equipment",
      reason: "Damaged microscope slide",
      amount: 500,
      status: "unpaid",
      dueDate: "May 30, 2023"
    }
  ];

  const paidFines = [
    {
      id: "F003",
      date: "April 5, 2023",
      category: "Library",
      reason: "Late book return (3 days)",
      amount: 150,
      status: "paid",
      paidDate: "April 10, 2023",
      receipt: "REC0001.pdf"
    },
    {
      id: "F004",
      date: "March 15, 2023",
      category: "Property Damage",
      reason: "Broken classroom chair",
      amount: 1200,
      status: "paid",
      paidDate: "March 20, 2023",
      receipt: "REC0002.pdf"
    },
    {
      id: "F005",
      date: "February 8, 2023",
      category: "ID Card",
      reason: "ID card replacement",
      amount: 300,
      status: "paid",
      paidDate: "February 10, 2023",
      receipt: "REC0003.pdf"
    }
  ];

  const disputedFines = [
    {
      id: "F006",
      date: "May 5, 2023",
      category: "Attendance",
      reason: "Proxy attendance in Physics class",
      amount: 1000,
      status: "disputed",
      submittedOn: "May 7, 2023",
      response: "Under review by Disciplinary Committee"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge className="bg-green-500">Paid</Badge>;
      case "unpaid":
        return <Badge className="bg-red-500">Unpaid</Badge>;
      case "disputed":
        return <Badge className="bg-amber-500">Disputed</Badge>;
      case "processing":
        return <Badge className="bg-blue-500">Processing</Badge>;
      default:
        return null;
    }
  };

  const totalUnpaidAmount = currentFines.reduce((total, fine) => total + fine.amount, 0);

  return (
    <div className="container py-6 space-y-8">
      <div className="flex flex-col md:flex-row gap-6">
        <Card className="w-full md:w-2/3">
          <CardHeader>
            <CardTitle>Current Fines</CardTitle>
            <CardDescription>
              Pending fines that require payment
            </CardDescription>
          </CardHeader>
          <CardContent>
            {currentFines.length > 0 ? (
              <div className="space-y-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fine ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentFines.map((fine) => (
                      <TableRow key={fine.id}>
                        <TableCell className="font-medium">{fine.id}</TableCell>
                        <TableCell>{fine.date}</TableCell>
                        <TableCell>{fine.category}</TableCell>
                        <TableCell>{fine.reason}</TableCell>
                        <TableCell>₹{fine.amount.toLocaleString()}</TableCell>
                        <TableCell>{fine.dueDate}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <AlertTriangle className="h-4 w-4 text-amber-500 mr-2" />
                            {getStatusBadge(fine.status)}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Total Amount Due</p>
                    <p className="text-2xl font-bold">₹{totalUnpaidAmount.toLocaleString()}</p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      Dispute
                    </Button>
                    <Button>
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pay Now
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center bg-muted/30 rounded-lg">
                <CheckCircle className="h-12 w-12 text-green-500 mb-2" />
                <h3 className="text-xl font-medium">No Pending Fines</h3>
                <p className="text-muted-foreground mt-1">You have no unpaid fines at the moment.</p>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="w-full md:w-1/3">
          <CardHeader>
            <CardTitle>Fine Regulations</CardTitle>
            <CardDescription>
              Common fine categories and amounts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-b pb-3">
                <div className="font-medium mb-1">Library Fines</div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>Late return: ₹50 per day</li>
                  <li>Damaged book: ₹500 or replacement cost</li>
                  <li>Lost book: Full cost + ₹300 processing fee</li>
                </ul>
              </div>
              
              <div className="border-b pb-3">
                <div className="font-medium mb-1">Property Damage</div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>Classroom furniture: ₹1,000 - ₹2,500</li>
                  <li>Lab equipment: As per actual cost</li>
                  <li>Computer/IT equipment: Full repair/replacement cost</li>
                </ul>
              </div>
              
              <div className="border-b pb-3">
                <div className="font-medium mb-1">Disciplinary Fines</div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>Proxy attendance: ₹1,000</li>
                  <li>Misbehavior: ₹500 - ₹2,000</li>
                  <li>Dress code violation: ₹200</li>
                </ul>
              </div>
              
              <div>
                <div className="font-medium mb-1">ID Card & Documents</div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>ID card replacement: ₹300</li>
                  <li>Late submission of documents: ₹100 per day</li>
                  <li>Certificate request (urgent): ₹500</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="paid" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="paid">Payment History</TabsTrigger>
          <TabsTrigger value="disputed">Disputed Fines</TabsTrigger>
        </TabsList>
        
        <TabsContent value="paid">
          <Card>
            <CardHeader>
              <CardTitle>Fine Payment History</CardTitle>
              <CardDescription>Previously paid fines and penalties</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fine ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Paid On</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paidFines.map((fine) => (
                    <TableRow key={fine.id}>
                      <TableCell className="font-medium">{fine.id}</TableCell>
                      <TableCell>{fine.date}</TableCell>
                      <TableCell>{fine.category}</TableCell>
                      <TableCell>{fine.reason}</TableCell>
                      <TableCell>₹{fine.amount.toLocaleString()}</TableCell>
                      <TableCell>{fine.paidDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {getStatusBadge(fine.status)}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Receipt
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="disputed">
          <Card>
            <CardHeader>
              <CardTitle>Disputed Fines</CardTitle>
              <CardDescription>Fines that you have disputed</CardDescription>
            </CardHeader>
            <CardContent>
              {disputedFines.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fine ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Reason</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Submitted On</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Response</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {disputedFines.map((fine) => (
                      <TableRow key={fine.id}>
                        <TableCell className="font-medium">{fine.id}</TableCell>
                        <TableCell>{fine.date}</TableCell>
                        <TableCell>{fine.category}</TableCell>
                        <TableCell>{fine.reason}</TableCell>
                        <TableCell>₹{fine.amount.toLocaleString()}</TableCell>
                        <TableCell>{fine.submittedOn}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-amber-500 mr-2" />
                            {getStatusBadge(fine.status)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{fine.response}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center bg-muted/30 rounded-lg">
                  <XCircle className="h-12 w-12 text-muted-foreground mb-2" />
                  <h3 className="text-xl font-medium">No Disputed Fines</h3>
                  <p className="text-muted-foreground mt-1">You have not disputed any fines yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Fines;
