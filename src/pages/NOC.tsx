
import React, { useState } from "react";
import { FileText, Search, PlusCircle, CheckCircle, XCircle, Clock, Upload } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

// Mock data for NOC applications
const mockNocApplications = [
  {
    id: "NOC-2023-001",
    purpose: "Internship at XYZ Company",
    submittedDate: "2023-06-15",
    status: "approved",
    comments: "Approved by the Head of Department",
    document: "internship_letter.pdf"
  },
  {
    id: "NOC-2023-002",
    purpose: "Participation in Hackathon",
    submittedDate: "2023-07-22",
    status: "pending",
    comments: "Under review by the Dean",
    document: "hackathon_invitation.pdf"
  },
  {
    id: "NOC-2023-003",
    purpose: "Research Visit to ABC University",
    submittedDate: "2023-08-10",
    status: "rejected",
    comments: "Insufficient details provided",
    document: "research_proposal.pdf"
  }
];

const NOC = () => {
  const [activeTab, setActiveTab] = useState("apply");
  const [purpose, setPurpose] = useState("");
  const [details, setDetails] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [applications, setApplications] = useState(mockNocApplications);
  const [filteredApplications, setFilteredApplications] = useState(mockNocApplications);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Function to handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Function to handle NOC application submission
  const handleSubmitNOC = (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose || !details) {
      toast({
        title: "Incomplete Form",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    if (!selectedFile) {
      toast({
        title: "Missing Document",
        description: "Please upload a supporting document",
        variant: "destructive",
      });
      return;
    }

    // Create a new NOC application
    const newApplication = {
      id: `NOC-${new Date().getFullYear()}-${(applications.length + 1).toString().padStart(3, '0')}`,
      purpose,
      submittedDate: new Date().toISOString().split('T')[0],
      status: "pending",
      comments: "Awaiting review",
      document: selectedFile.name
    };

    // Add to applications
    const updatedApplications = [...applications, newApplication];
    setApplications(updatedApplications);
    setFilteredApplications(updatedApplications);

    // Reset form
    setPurpose("");
    setDetails("");
    setSelectedFile(null);

    // Show success message
    toast({
      title: "Application Submitted",
      description: `Your NOC application (${newApplication.id}) has been submitted successfully.`,
    });

    // Switch to status tab
    setActiveTab("status");
  };

  // Function to handle search
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredApplications(applications);
      return;
    }

    const filtered = applications.filter(app => 
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      app.purpose.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredApplications(filtered);
  };

  // Function to get badge color based on status
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">Approved</Badge>;
      case "rejected":
        return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">Rejected</Badge>;
      case "pending":
        return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>;
      default:
        return null;
    }
  };

  // Function to get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "rejected":
        return <XCircle className="h-5 w-5 text-destructive" />;
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">No Objection Certificate (NOC)</h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="apply" className="flex items-center gap-2">
            <PlusCircle className="h-4 w-4" />
            Apply for NOC
          </TabsTrigger>
          <TabsTrigger value="status" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Check Status
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="apply" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" />
                NOC Application Form
              </CardTitle>
              <CardDescription>
                Fill the form below to apply for a No Objection Certificate
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitNOC} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose of NOC <span className="text-destructive">*</span></Label>
                  <Input 
                    id="purpose" 
                    placeholder="e.g., Internship, Part-time Job, Research Visit" 
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="details">Details <span className="text-destructive">*</span></Label>
                  <Textarea 
                    id="details" 
                    placeholder="Provide additional details about your request"
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="document">Supporting Document <span className="text-destructive">*</span></Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="document"
                      type="file"
                      onChange={handleFileChange}
                      className="flex-1"
                      accept=".pdf,.doc,.docx"
                      required
                    />
                    {!selectedFile && (
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => document.getElementById("document")?.click()}
                        className="flex items-center gap-2"
                      >
                        <Upload className="h-4 w-4" />
                        Upload
                      </Button>
                    )}
                  </div>
                  {selectedFile && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Selected file: {selectedFile.name}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Upload a supporting document (PDF, DOC, DOCX) related to your NOC request
                  </p>
                </div>
                
                <Button type="submit" className="w-full">Submit Application</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="status" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Search className="h-5 w-5 text-accent" />
                Search Applications
              </CardTitle>
              <CardDescription>
                Search for your NOC applications by ID or purpose
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2 mb-6">
                <Input
                  placeholder="Search by ID or purpose..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleSearch} type="button">Search</Button>
              </div>
              
              <div className="space-y-4">
                {filteredApplications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No applications found.
                  </div>
                ) : (
                  filteredApplications.map(app => (
                    <Card key={app.id} className="overflow-hidden">
                      <div className={`h-1.5 w-full ${
                        app.status === "approved" ? "bg-green-500" : 
                        app.status === "rejected" ? "bg-destructive" : 
                        "bg-yellow-500"
                      }`} />
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium">{app.purpose}</h3>
                            <p className="text-sm text-muted-foreground">{app.id} • Submitted on {app.submittedDate}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(app.status)}
                            {getStatusBadge(app.status)}
                          </div>
                        </div>
                        <div className="mt-4 text-sm space-y-2">
                          <p><strong>Comments:</strong> {app.comments}</p>
                          <p>
                            <strong>Document:</strong> 
                            <span className="ml-2 inline-flex items-center gap-1">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              {app.document}
                            </span>
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NOC;
