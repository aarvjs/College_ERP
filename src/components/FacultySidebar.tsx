
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Book, 
  Calendar, 
  FileText, 
  Home, 
  Menu, 
  X,
  User,
  LogOut,
  UserCheck,
  FileCheck,
  CalendarDays,
  Clock
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { toast } from "@/hooks/use-toast";

type SidebarLink = {
  title: string;
  icon: React.ElementType;
  path: string;
  badge?: number;
};

const sidebarLinks: SidebarLink[] = [
  { title: "Dashboard", icon: Home, path: "/faculty/dashboard" },
  { title: "Mark Attendance", icon: UserCheck, path: "/faculty/attendance" },
  { title: "My Attendance", icon: Clock, path: "/faculty/my-attendance" },
  { title: "Marks Management", icon: FileCheck, path: "/faculty/marks" },
  { title: "Leave Application", icon: CalendarDays, path: "/faculty/leave" },
  { title: "Class Schedule", icon: Calendar, path: "/faculty/schedule" },
  { title: "Course Materials", icon: Book, path: "/faculty/materials" },
  { title: "Reports", icon: FileText, path: "/faculty/reports" },
  { title: "Profile", icon: User, path: "/faculty/profile" },
];

const FacultySidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(!isMobile);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account",
    });
    
    navigate("/select-role");
  };

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-md bg-background border border-border md:hidden"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 backdrop-blur-sm md:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "fixed top-0 left-0 h-full bg-background border-r border-border z-40",
          "transition-all duration-300 ease-in-out",
          "flex flex-col",
          isOpen ? "w-64" : "w-0 -translate-x-full md:translate-x-0 md:w-20",
          "md:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          <div className={cn("flex items-center", !isOpen && "md:hidden")}>
            <User className="w-8 h-8 text-accent" />
            <span className="ml-2 font-semibold text-lg">Faculty ERP</span>
          </div>
          <div className={cn("md:hidden", !isOpen && "hidden")}>
            <button 
              onClick={toggleSidebar}
              className="p-2 rounded-md hover:bg-accent/10"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;
              
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-md transition-colors relative group",
                      isActive 
                        ? "bg-accent text-accent-foreground font-medium" 
                        : "hover:bg-accent/10 text-foreground"
                    )}
                    onClick={isMobile ? () => setIsOpen(false) : undefined}
                  >
                    <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-accent-foreground" : "text-muted-foreground")} />
                    
                    <span className={cn(
                      "ml-3 text-sm whitespace-nowrap transition-opacity",
                      !isOpen && "md:hidden"
                    )}>
                      {link.title}
                    </span>
                    
                    {!isOpen && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground rounded-md whitespace-nowrap z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 text-sm">
                        {link.title}
                      </div>
                    )}
                    
                    {link.badge && (
                      <span className={cn(
                        "ml-auto bg-destructive text-destructive-foreground text-xs px-1.5 py-0.5 rounded-full",
                        !isOpen && "md:hidden"
                      )}>
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={cn(
          "border-t border-border p-3 flex items-center",
          !isOpen && "justify-center"
        )}>
          <ThemeToggle />
          {isOpen && (
            <div className="ml-3">
              <p className="text-sm text-muted-foreground">Theme</p>
            </div>
          )}
        </div>

        <div className={cn(
          "border-t border-border p-3",
          !isOpen && "flex justify-center"
        )}>
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center w-full px-3 py-2 rounded-md text-destructive hover:bg-destructive/10 transition-colors",
              !isOpen && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className={cn(
              "ml-3 text-sm whitespace-nowrap",
              !isOpen && "md:hidden"
            )}>
              Logout
            </span>
            {!isOpen && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground rounded-md whitespace-nowrap z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 text-sm">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default FacultySidebar;
