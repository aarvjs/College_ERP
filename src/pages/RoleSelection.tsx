
import React from "react";
import { GraduationCap, Users, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome to ERP System</h1>
          <p className="text-muted-foreground">Please select your role to continue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Student Role */}
          <Card 
            className="border-2 hover:border-primary hover:shadow-lg transition-all cursor-pointer"
            onClick={() => navigate("/select-role")}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                <GraduationCap className="w-8 h-8 text-blue-500" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Student</h2>
              <p className="text-muted-foreground mb-4">Access your courses, attendance, results and more</p>
              <Button 
                variant="outline" 
                className="mt-auto w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/dashboard");
                }}
              >
                Login as Student
              </Button>
            </CardContent>
          </Card>

          {/* Faculty Role */}
          <Card 
            className="border-2 hover:border-green-500 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => navigate("/faculty")}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Faculty</h2>
              <p className="text-muted-foreground mb-4">Manage classes, attendance, grades and student records</p>
              <Button 
                variant="outline" 
                className="mt-auto w-full border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/faculty");
                }}
              >
                Login as Faculty
              </Button>
            </CardContent>
          </Card>

          {/* Admin Role */}
          <Card 
            className="border-2 hover:border-red-500 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => navigate("/admin-dashboard")}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Admin</h2>
              <p className="text-muted-foreground mb-4">System administration and user management</p>
              <Button 
                variant="outline" 
                className="mt-auto w-full border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/admin-dashboard");
                }}
              >
                Login as Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
