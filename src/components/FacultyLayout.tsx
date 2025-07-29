
import React from "react";
import { Outlet } from "react-router-dom";
import FacultySidebar from "./FacultySidebar";
import ChatBot from "./ChatBot";

const FacultyLayout = () => {
  return (
    <div className="min-h-screen w-full bg-background">
      <FacultySidebar />
      <div className="md:ml-20 lg:ml-64 p-6">
        <Outlet />
      </div>
      <ChatBot />
    </div>
  );
};

export default FacultyLayout;
