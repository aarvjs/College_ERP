
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Book, BookOpen, Clock, CheckCircle, XCircle, Calendar } from "lucide-react";

interface BookItem {
  id: string;
  title: string;
  author: string;
  dueDate?: string;
  status: "available" | "issued" | "overdue" | "reserved";
  cover: string;
}

const Library = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  const borrowedBooks: BookItem[] = [
    {
      id: "B001",
      title: "Data Structures and Algorithms",
      author: "Robert Lafore",
      dueDate: "2023-06-15",
      status: "issued",
      cover: "/placeholder.svg",
    },
    {
      id: "B002",
      title: "Computer Networks",
      author: "Andrew S. Tanenbaum",
      dueDate: "2023-06-10",
      status: "overdue",
      cover: "/placeholder.svg",
    },
    {
      id: "B003",
      title: "Database Management Systems",
      author: "Raghu Ramakrishnan",
      dueDate: "2023-06-20",
      status: "issued",
      cover: "/placeholder.svg",
    },
  ];

  const recommendedBooks: BookItem[] = [
    {
      id: "R001",
      title: "Introduction to AI",
      author: "Stuart Russell",
      status: "available",
      cover: "/placeholder.svg",
    },
    {
      id: "R002",
      title: "Machine Learning",
      author: "Tom Mitchell",
      status: "available",
      cover: "/placeholder.svg",
    },
    {
      id: "R003",
      title: "Cloud Computing",
      author: "Rajkumar Buyya",
      status: "reserved",
      cover: "/placeholder.svg",
    },
    {
      id: "R004",
      title: "Web Development",
      author: "Jennifer Robbins",
      status: "available",
      cover: "/placeholder.svg",
    },
  ];

  const libraryHistory = [
    { 
      id: "H001", 
      title: "Operating Systems", 
      status: "returned", 
      borrowDate: "2023-05-01", 
      returnDate: "2023-05-15" 
    },
    { 
      id: "H002", 
      title: "Software Engineering", 
      status: "returned", 
      borrowDate: "2023-04-15", 
      returnDate: "2023-04-30" 
    },
    { 
      id: "H003", 
      title: "Compiler Design", 
      status: "returned", 
      borrowDate: "2023-03-20", 
      returnDate: "2023-04-05" 
    },
    { 
      id: "H004", 
      title: "Theory of Computation", 
      status: "returned", 
      borrowDate: "2023-02-10", 
      returnDate: "2023-02-25" 
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-green-500">Available</Badge>;
      case "issued":
        return <Badge className="bg-blue-500">Issued</Badge>;
      case "overdue":
        return <Badge className="bg-red-500">Overdue</Badge>;
      case "reserved":
        return <Badge className="bg-amber-500">Reserved</Badge>;
      case "returned":
        return <Badge className="bg-slate-500">Returned</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Library Portal</h2>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <Tabs defaultValue="borrowed" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="borrowed">
            <BookOpen className="mr-2 h-4 w-4" />
            Borrowed Books
          </TabsTrigger>
          <TabsTrigger value="recommended">
            <Book className="mr-2 h-4 w-4" />
            Recommended
          </TabsTrigger>
          <TabsTrigger value="history">
            <Clock className="mr-2 h-4 w-4" />
            History
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="borrowed" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {borrowedBooks.map((book) => (
              <Card key={book.id} className="overflow-hidden">
                <div className="flex h-full">
                  <div className="w-1/3 bg-muted flex items-center justify-center p-4">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={book.cover} alt={book.title} />
                      <AvatarFallback>{book.title.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="w-2/3 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold line-clamp-2">{book.title}</h3>
                        {getStatusBadge(book.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{book.author}</p>
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex items-center text-sm">
                        <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>Due: {book.dueDate}</span>
                      </div>
                      <Button variant="outline" className="w-full mt-2">
                        Renew Book
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="recommended" className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommendedBooks.map((book) => (
              <Card key={book.id}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <CardTitle className="text-lg">{book.title}</CardTitle>
                    {getStatusBadge(book.status)}
                  </div>
                  <CardDescription>{book.author}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center pb-0">
                  <Avatar className="h-32 w-32">
                    <AvatarImage src={book.cover} alt={book.title} />
                    <AvatarFallback>{book.title.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                </CardContent>
                <CardFooter className="pt-4">
                  <Button 
                    className="w-full" 
                    variant={book.status === "available" ? "default" : "outline"}
                    disabled={book.status !== "available"}
                  >
                    {book.status === "available" ? "Borrow" : book.status === "reserved" ? "Reserved" : "Unavailable"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Borrowing History</CardTitle>
              <CardDescription>Your recent library activity</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Return Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {libraryHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>{item.borrowDate}</TableCell>
                      <TableCell>{item.returnDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          {item.status === "returned" ? (
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500 mr-2" />
                          )}
                          {getStatusBadge(item.status)}
                        </div>
                      </TableCell>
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

export default Library;
