
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import FacultyLayout from "./components/FacultyLayout";
import RoleSelection from "./pages/RoleSelection";
import Index from "./pages/Index";
import Attendance from "./pages/Attendance";
import Results from "./pages/Results";
import Timetable from "./pages/Timetable";
import Library from "./pages/Library";
import Fees from "./pages/Fees";
import Hostel from "./pages/Hostel";
import Leave from "./pages/Leave";
import Fines from "./pages/Fines";
import Transportation from "./pages/Transportation";
import Profile from "./pages/Profile";
import FacultyProfile from "./pages/FacultyProfile";
import SemesterRegistration from "./pages/SemesterRegistration";
import NOC from "./pages/NOC";
import FacultyDashboard from "./pages/FacultyDashboard";
import FacultyAttendance from "./pages/FacultyAttendance";
import FacultyMyAttendance from "./pages/FacultyMyAttendance";
import FacultyMarks from "./pages/FacultyMarks";
import FacultyLeave from "./pages/FacultyLeave";
import FacultyReports from "./pages/FacultyReports";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
// import StudentLogin from "./pages/StudentLogin";
// import ChangePassword from "./pages/ChangePassword";

// Debug component to log current route
const RouteLogger = () => {
  const location = useLocation();
  
  useEffect(() => {
    console.log("Current route:", location.pathname);
  }, [location]);
  
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteLogger />
          <Routes>
            {/* Role Selection - Landing Page */}
            <Route path="/" element={<RoleSelection />} />
            
            {/* Student Login */}
            {/* <Route path="/select-role" element={<StudentLogin />} /> 
            <Route path="/change-password" element={<ChangePassword />} /> */}
            
            {/* Student Routes */}
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Index />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/results" element={<Results />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/library" element={<Library />} />
              <Route path="/fees" element={<Fees />} />
              <Route path="/hostel" element={<Hostel />} />
              <Route path="/leave" element={<Leave />} />
              <Route path="/fines" element={<Fines />} />
              <Route path="/transportation" element={<Transportation />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/semester-registration" element={<SemesterRegistration />} />
              <Route path="/noc" element={<NOC />} />
            </Route>
            
            {/* Faculty Routes */}
            <Route path="/faculty" element={<FacultyLayout />}>
              <Route index element={<FacultyDashboard />} />
              <Route path="dashboard" element={<FacultyDashboard />} />
              <Route path="attendance" element={<FacultyAttendance />} />
              <Route path="my-attendance" element={<FacultyMyAttendance />} />
              <Route path="marks" element={<FacultyMarks />} />
              <Route path="leave" element={<FacultyLeave />} />
              <Route path="schedule" element={<FacultyDashboard />} />
              <Route path="materials" element={<FacultyDashboard />} />
              <Route path="reports" element={<FacultyReports />} />
              <Route path="profile" element={<FacultyProfile />} />
            </Route>
            
            {/* Admin Dashboard */}
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
