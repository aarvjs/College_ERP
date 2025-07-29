
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { BadgeDollarSign } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const FineForm = () => {
  const [studentCRN, setStudentCRN] = React.useState("");
  const [fineAmount, setFineAmount] = React.useState("");
  const [fineReason, setFineReason] = React.useState("");

  const handleFineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Fine Issued",
      description: `Fine of ₹${fineAmount} has been issued to student ${studentCRN}`,
    });
    setStudentCRN("");
    setFineAmount("");
    setFineReason("");
  };

  return (
    <form onSubmit={handleFineSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="crn">Student CRN</Label>
        <Input
          id="crn"
          placeholder="Enter student's CRN number"
          value={studentCRN}
          onChange={(e) => setStudentCRN(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amount">Fine Amount (₹)</Label>
        <Input
          id="amount"
          type="number"
          min="0"
          placeholder="Enter fine amount"
          value={fineAmount}
          onChange={(e) => setFineAmount(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Reason for Fine</Label>
        <Textarea
          id="reason"
          placeholder="Explain the reason for issuing this fine"
          value={fineReason}
          onChange={(e) => setFineReason(e.target.value)}
          required
        />
      </div>

      <div className="flex justify-end">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button type="button">
              <BadgeDollarSign className="mr-2 h-4 w-4" />
              Issue Fine
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Fine Issuance</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to issue a fine of ₹{fineAmount} to student {studentCRN}?
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={(e) => handleFineSubmit(e as any)}>
                Confirm
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </form>
  );
};

export default FineForm;
