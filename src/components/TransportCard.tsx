
import React from "react";
import { cn } from "@/lib/utils";
import { Bus, Clock, MapPin } from "lucide-react";

interface TransportCardProps {
  className?: string;
  busNumber: string;
  route: string;
  time: string;
  status: "on-time" | "delayed" | "canceled";
}

const TransportCard = ({
  className,
  busNumber,
  route,
  time,
  status
}: TransportCardProps) => {
  const getStatusClasses = (status: string) => {
    switch (status) {
      case "on-time":
        return "bg-green-500/10 text-green-500";
      case "delayed":
        return "bg-yellow-500/10 text-yellow-500";
      case "canceled":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "on-time":
        return "On Time";
      case "delayed":
        return "Delayed";
      case "canceled":
        return "Canceled";
      default:
        return status;
    }
  };

  return (
    <div className={cn("p-4 bg-card rounded-lg border border-border", className)}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
            <Bus className="w-4 h-4 text-accent" />
          </div>
          <h3 className="font-medium">Bus {busNumber}</h3>
        </div>
        
        <span 
          className={cn(
            "px-2 py-0.5 rounded-full text-xs font-medium",
            getStatusClasses(status)
          )}
        >
          {getStatusText(status)}
        </span>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
          <span>{route}</span>
        </div>
        
        <div className="flex items-start gap-2">
          <Clock className="w-4 h-4 text-muted-foreground mt-0.5" />
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
};

export default TransportCard;
