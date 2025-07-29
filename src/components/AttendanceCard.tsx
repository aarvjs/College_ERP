
import React from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface AttendanceCardProps {
  subject: string;
  percentage: number;
  present: number;
  total: number;
  className?: string;
}

const AttendanceCard = ({
  subject,
  percentage,
  present,
  total,
  className,
}: AttendanceCardProps) => {
  // Helper to determine the color based on the percentage
  const getProgressColorClass = (value: number) => {
    if (value < 75) return "bg-destructive";
    if (value < 85) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div
      className={cn(
        "p-3 rounded-lg border border-border flex flex-col",
        className
      )}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium">{subject}</h3>
        <span
          className={cn(
            "text-sm px-2 py-0.5 rounded-full",
            percentage < 75
              ? "bg-destructive/10 text-destructive"
              : percentage < 85
              ? "bg-yellow-500/10 text-yellow-500"
              : "bg-green-500/10 text-green-500"
          )}
        >
          {percentage}%
        </span>
      </div>

      <Progress
        value={percentage}
        className={cn("h-2", getProgressColorClass(percentage))}
      />

      <p className="text-sm text-muted-foreground mt-2">
        Present: {present}/{total} classes
      </p>
    </div>
  );
};

export default AttendanceCard;
