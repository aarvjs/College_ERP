
import React, { useState } from "react";
import { Award, Download, Filter, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data for exam results
const semestersData = [
  {
    id: 1,
    name: "Semester 5",
    year: "2022-2023",
    gpa: 8.7,
    subjects: [
      { code: "CS301", name: "Data Structures", credits: 4, grade: "A", score: 92 },
      { code: "CS302", name: "Software Engineering", credits: 4, grade: "B+", score: 85 },
      { code: "CS303", name: "Database Management", credits: 4, grade: "A-", score: 88 },
      { code: "CS304", name: "Operating Systems", credits: 4, grade: "A", score: 90 },
      { code: "CS305", name: "Computer Networks", credits: 4, grade: "B", score: 82 },
      { code: "MA301", name: "Discrete Mathematics", credits: 3, grade: "A", score: 94 },
    ],
  },
  {
    id: 2,
    name: "Semester 4",
    year: "2021-2022",
    gpa: 8.5,
    subjects: [
      { code: "CS201", name: "Object Oriented Programming", credits: 4, grade: "A", score: 91 },
      { code: "CS202", name: "Computer Architecture", credits: 4, grade: "B+", score: 86 },
      { code: "CS203", name: "Algorithms", credits: 4, grade: "A-", score: 89 },
      { code: "CS204", name: "Web Technologies", credits: 3, grade: "A", score: 93 },
      { code: "MA201", name: "Probability and Statistics", credits: 3, grade: "B+", score: 87 },
    ],
  },
];

const Results = () => {
  const [selectedSemester, setSelectedSemester] = useState(semestersData[0].id.toString());

  // Get the selected semester data
  const semesterData = semestersData.find(semester => semester.id.toString() === selectedSemester);

  // Calculate the grade distribution for the selected semester
  const getGradeDistribution = (subjects: any[]) => {
    const distribution: any = {
      "A": 0,
      "A-": 0,
      "B+": 0,
      "B": 0,
      "B-": 0,
      "C+": 0,
      "C": 0,
      "C-": 0,
      "D": 0,
      "F": 0,
    };

    subjects.forEach(subject => {
      distribution[subject.grade] += 1;
    });

    return distribution;
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-500";
    if (grade.startsWith("B")) return "text-blue-500";
    if (grade.startsWith("C")) return "text-yellow-500";
    if (grade === "D") return "text-orange-500";
    return "text-destructive";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Exam Results</h1>
          <p className="text-muted-foreground">View your academic performance</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="flex items-center gap-1">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-1">
            <Download className="h-4 w-4" />
            <span>Download</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Select value={selectedSemester} onValueChange={setSelectedSemester}>
          <SelectTrigger className="w-full md:w-[250px]">
            <SelectValue placeholder="Select Semester" />
          </SelectTrigger>
          <SelectContent>
            {semestersData.map(semester => (
              <SelectItem key={semester.id} value={semester.id.toString()}>
                {semester.name} ({semester.year})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {semesterData && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Award className="w-5 h-5 mr-2 text-accent" />
                  GPA Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex justify-center">
                  <div className="text-center">
                    <span className="text-4xl font-bold">{semesterData.gpa}</span>
                    <p className="text-muted-foreground mt-1">Semester GPA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Grade Distribution</CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="grid grid-cols-5 gap-2">
                  {Object.entries(getGradeDistribution(semesterData.subjects)).map(([grade, count]) => (
                    <div key={grade} className="text-center">
                      <div className={`text-xl font-semibold ${getGradeColor(grade)}`}>{grade}</div>
                      <div className="text-sm text-muted-foreground">{count as number}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Subject Grades</CardTitle>
              <CardDescription>
                {semesterData.name} ({semesterData.year})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4 font-medium">Course Code</th>
                      <th className="text-left py-2 px-4 font-medium">Course Name</th>
                      <th className="text-center py-2 px-4 font-medium">Credits</th>
                      <th className="text-center py-2 px-4 font-medium">Score</th>
                      <th className="text-center py-2 px-4 font-medium">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {semesterData.subjects.map((subject, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{subject.code}</td>
                        <td className="py-3 px-4">{subject.name}</td>
                        <td className="py-3 px-4 text-center">{subject.credits}</td>
                        <td className="py-3 px-4 text-center">{subject.score}/100</td>
                        <td className="py-3 px-4 text-center">
                          <Badge 
                            className={`${getGradeColor(subject.grade)} bg-transparent border font-medium`}
                          >
                            {subject.grade}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Results;
