
import React from "react";
import { cn } from "@/lib/utils";
import { User } from "lucide-react";

interface StudentProfileProps {
  className?: string;
  compact?: boolean;
}

const StudentProfile = ({ className, compact = false }: StudentProfileProps) => {
  // Mock student data
  const student = {
    id: "STU123456",
    name: "Rahul Sharma",
    course: "B.Tech Computer Science",
    year: "3rd Year",
    semester: "6th Semester",
    section: "A",
    email: "rahul.sharma@example.com",
    enrollmentDate: "August 2021",
    avatar: null, // No avatar set, will use fallback
  };

  if (compact) {
    return (
      <div className={cn("flex items-center space-x-3", className)}>
        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
          <User className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-medium text-sm">{student.name}</h3>
          <p className="text-xs text-muted-foreground">{student.id}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("p-6 bg-card rounded-lg border border-border animate-scale-in", className)}>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
          <User className="w-10 h-10 text-accent" />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-xl font-semibold text-balance">{student.name}</h2>
          <p className="text-sm text-muted-foreground mb-4">{student.id}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Program</h3>
              <p className="text-sm">{student.course}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Year & Semester</h3>
              <p className="text-sm">{student.year}, {student.semester}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Section</h3>
              <p className="text-sm">{student.section}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
              <p className="text-sm truncate max-w-full">{student.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
