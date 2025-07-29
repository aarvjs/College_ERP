
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ComplaintForm = () => {
  const [complaintTitle, setComplaintTitle] = React.useState("");
  const [complaintDescription, setComplaintDescription] = React.useState("");

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Complaint Submitted",
      description: "Your complaint has been recorded and will be reviewed.",
    });
    setComplaintTitle("");
    setComplaintDescription("");
  };

  return (
    <form onSubmit={handleComplaintSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Complaint Title</Label>
        <Input
          id="title"
          placeholder="Brief title for your complaint"
          value={complaintTitle}
          onChange={(e) => setComplaintTitle(e.target.value)}
          required
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Detailed Description</Label>
        <Textarea
          id="description"
          placeholder="Provide detailed information about your complaint"
          className="min-h-[150px]"
          value={complaintDescription}
          onChange={(e) => setComplaintDescription(e.target.value)}
          required
        />
      </div>

      <div className="flex justify-end">
        <Button type="submit">
          <FileText className="mr-2 h-4 w-4" />
          Submit Complaint
        </Button>
      </div>
    </form>
  );
};

export default ComplaintForm;
