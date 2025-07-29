
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComplaintForm from "@/components/faculty/ComplaintForm";
import FineForm from "@/components/faculty/FineForm";

const FacultyReports = () => {
  return (
    <div className="container py-6 space-y-6">
      <h1 className="text-3xl font-bold">Faculty Reports & Actions</h1>
      
      <Tabs defaultValue="complaints" className="w-full">
        <TabsList>
          <TabsTrigger value="complaints">Submit Complaint</TabsTrigger>
          <TabsTrigger value="fines">Issue Fine</TabsTrigger>
        </TabsList>

        <TabsContent value="complaints">
          <Card>
            <CardHeader>
              <CardTitle>Submit a Complaint</CardTitle>
              <CardDescription>
                Report any issues or concerns that need attention from the administration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ComplaintForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fines">
          <Card>
            <CardHeader>
              <CardTitle>Issue Student Fine</CardTitle>
              <CardDescription>
                Issue fines for disciplinary actions or violations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FineForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FacultyReports;
