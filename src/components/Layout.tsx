
import React from "react";
import { Outlet } from "react-router-dom";
import AppSidebar from "./AppSidebar";
import { ThemeProvider } from "@/context/ThemeContext";
import ChatBot from "./ChatBot";

const Layout = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
        <AppSidebar />
        <main className="flex-1 ml-0 md:ml-20 lg:ml-64 transition-all duration-300 overflow-y-auto min-h-screen w-full">
          <div className="page-container">
            <Outlet />
          </div>
        </main>
        <ChatBot />
      </div>
    </ThemeProvider>
  );
};

export default Layout;
