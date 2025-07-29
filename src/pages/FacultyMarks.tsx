
import React, { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  AlertCircle, 
  Check, 
  FileUp, 
  Search, 
  Upload 
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

const coursesList = [
  { id: "CS101", name: "Introduction to Computer Science" },
  { id: "CS201", name: "Data Structures" },
  { id: "CS301", name: "Database Management" },
  { id: "CS401", name: "Software Engineering" },
  { id: "CS501", name: "Computer Networks" },
  { id: "CS601", name: "Operating Systems" },
  { id: "CS701", name: "Artificial Intelligence" },
];

const examTypes = [
  "Quiz 1", 
  "Quiz 2", 
  "Mid-Term", 
  "Assignment 1", 
  "Assignment 2", 
  "Lab Work", 
  "Project", 
  "End-Term"
];

const FacultyMarks = () => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedExam, setSelectedExam] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedCourse) {
      toast({
        title: "Course not selected",
        description: "Please select a course before uploading marks",
        variant: "destructive",
      });
      return;
    }

    if (!selectedExam) {
      toast({
        title: "Exam type not selected",
        description: "Please select an exam type before uploading marks",
        variant: "destructive",
      });
      return;
    }

    if (!file) {
      toast({
        title: "File not selected",
        description: "Please select a file to upload",
        variant: "destructive",
      });
      return;
    }

    // Simulate successful upload
    setTimeout(() => {
      toast({
        title: "Marks uploaded successfully",
        description: `Marks for ${selectedExam} of ${coursesList.find(c => c.id === selectedCourse)?.name} have been uploaded`,
      });
      setFile(null);
    }, 1500);
  };

  // Mock student data
  const students = [
    { id: "2020CS01", name: "Aiden Smith", rollNo: "CS2001", marks: null },
    { id: "2020CS02", name: "Emma Johnson", rollNo: "CS2002", marks: 85 },
    { id: "2020CS03", name: "Noah Williams", rollNo: "CS2003", marks: 92 },
    { id: "2020CS04", name: "Olivia Brown", rollNo: "CS2004", marks: 78 },
    { id: "2020CS05", name: "Liam Jones", rollNo: "CS2005", marks: null },
    { id: "2020CS06", name: "Ava Miller", rollNo: "CS2006", marks: 88 },
    { id: "2020CS07", name: "Ethan Davis", rollNo: "CS2007", marks: 73 },
    { id: "2020CS08", name: "Sophia Garcia", rollNo: "CS2008", marks: 95 },
    { id: "2020CS09", name: "Lucas Rodriguez", rollNo: "CS2009", marks: 81 },
    { id: "2020CS10", name: "Isabella Martinez", rollNo: "CS2010", marks: null },
  ];

  const filteredStudents = students.filter(
    student => student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              student.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Marks Management</h1>
      </div>

      <Tabs defaultValue="upload" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">Upload Marks</TabsTrigger>
          <TabsTrigger value="manage">Manage Marks</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <FileUp className="w-5 h-5 mr-2 text-accent" />
                Upload Marks
              </CardTitle>
              <CardDescription>Upload student marks for exams and assignments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Course</label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {coursesList.map(course => (
                        <SelectItem key={course.id} value={course.id}>{course.id} - {course.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Exam Type</label>
                  <Select value={selectedExam} onValueChange={setSelectedExam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      {examTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Upload Marks File</label>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-md p-8 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    {file ? (
                      <div className="flex flex-col items-center">
                        <p className="text-sm font-medium">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm font-medium">Drag & drop your file here</p>
                        <p className="text-xs text-muted-foreground">Support for Excel or CSV files</p>
                      </>
                    )}
                    <label className="relative inline-flex items-center justify-center mt-2 cursor-pointer">
                      <span className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium">
                        Browse Files
                      </span>
                      <input 
                        type="file" 
                        className="sr-only" 
                        accept=".xlsx,.xls,.csv" 
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button onClick={handleUpload} className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload Marks
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-amber-500" />
                Upload Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-2">
                <p>Please follow these guidelines when uploading marks:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Use the official template available for download below</li>
                  <li>Ensure all student IDs are correct and match with the enrollment</li>
                  <li>Marks should be entered as whole numbers or with up to 2 decimal places</li>
                  <li>Maximum allowed marks should be as per the examination scheme</li>
                  <li>File size should not exceed 5MB</li>
                </ul>
              </div>
              <div>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <FileUp className="h-4 w-4" />
                  Download Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Manage Student Marks</CardTitle>
              <CardDescription>View and edit individual student marks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Course</label>
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {coursesList.map(course => (
                        <SelectItem key={course.id} value={course.id}>{course.id} - {course.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Exam Type</label>
                  <Select value={selectedExam} onValueChange={setSelectedExam}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exam type" />
                    </SelectTrigger>
                    <SelectContent>
                      {examTypes.map(type => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search" 
                    placeholder="Search by name or roll number..." 
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="border rounded-md">
                <div className="grid grid-cols-12 gap-2 p-3 border-b bg-muted/50 font-medium text-sm">
                  <div className="col-span-1">#</div>
                  <div className="col-span-3">Roll No</div>
                  <div className="col-span-5">Name</div>
                  <div className="col-span-3 text-right">Marks</div>
                </div>
                <div className="divide-y">
                  {filteredStudents.map((student, index) => (
                    <div key={student.id} className="grid grid-cols-12 gap-2 p-3 items-center text-sm">
                      <div className="col-span-1">{index + 1}</div>
                      <div className="col-span-3">{student.rollNo}</div>
                      <div className="col-span-5">{student.name}</div>
                      <div className="col-span-3 flex justify-end items-center gap-2">
                        {student.marks !== null ? (
                          <>
                            <div className="font-medium">{student.marks}</div>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800">
                              <Check className="w-3 h-3 mr-1" />
                              Submitted
                            </Badge>
                          </>
                        ) : (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800">
                            Pending
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Reports</CardTitle>
              <CardDescription>Generate and download performance reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {coursesList.map(course => (
                  <div key={course.id} className="border rounded-md p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-medium">{course.id} - {course.name}</h3>
                      <p className="text-sm text-muted-foreground">Academic Year 2023-2024 (Fall Semester)</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        Class Performance
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        Individual Reports
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-1">
                        Grade Distribution
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FacultyMarks;
