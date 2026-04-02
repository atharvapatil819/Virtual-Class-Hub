import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Assignments from "./pages/Assignments";
import Analytics from "./pages/Analytics";
import Schedule from "./pages/Schedule";
import Announcements from "./pages/Announcements";
import Gamification from "./pages/Gamification";
import Resources from "./pages/Resources";
import AIAssistant from "./pages/AIAssistant";

type Role = "teacher" | "student" | "parent";

export default function App() {
  const [role, setRole] = useState<Role>("teacher");
  const [active, setActive] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Reset to dashboard when role changes
  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    setActive("dashboard");
  };

  const renderPage = () => {
    switch (active) {
      case "dashboard":
        return <Dashboard role={role} setActive={setActive} />;
      case "attendance":
        return <Attendance />;
      case "assignments":
        return <Assignments role={role} />;
      case "analytics":
        return <Analytics />;
      case "schedule":
        return <Schedule />;
      case "announcements":
        return <Announcements role={role} />;
      case "gamification":
        return <Gamification role={role} />;
      case "resources":
        return <Resources role={role} />;
      case "ai":
        return <AIAssistant role={role} />;
      default:
        return <Dashboard role={role} setActive={setActive} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Navbar
        role={role}
        setRole={handleRoleChange}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        notifCount={3}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <Sidebar
        active={active}
        setActive={setActive}
        role={role}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <main className="md:ml-56 pt-14 min-h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
