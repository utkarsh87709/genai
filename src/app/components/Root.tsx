import { useState } from "react";
import { Outlet } from "react-router";
import NavigationSidebar from "./NavigationSidebar";
import TopNavigationBar from "./TopNavigationBar";

export default function Root() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Left Sidebar - Collapsible */}
      <NavigationSidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Fixed Top Navigation Bar - Responsive to sidebar */}
      <TopNavigationBar isCollapsed={isSidebarCollapsed} />

      {/* Main Content Area - Responsive to sidebar width */}
      <main
        className={`mt-16 min-h-[calc(100vh-4rem)] overflow-y-auto bg-background transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        <Outlet />
      </main>
    </div>
  );
}
