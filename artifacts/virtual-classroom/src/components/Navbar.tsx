import { Moon, Sun, Bell, GraduationCap, ChevronDown } from "lucide-react";

interface NavbarProps {
  role: "teacher" | "student" | "parent";
  setRole: (r: "teacher" | "student" | "parent") => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
  notifCount: number;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const ROLES = [
  { id: "teacher", label: "Teacher / Admin" },
  { id: "student", label: "Student" },
  { id: "parent", label: "Parent Observer" },
] as const;

export default function Navbar({ role, setRole, darkMode, setDarkMode, notifCount, sidebarOpen, setSidebarOpen }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex items-center h-full px-4 gap-3">
        {/* Hamburger */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-md hover:bg-muted transition-colors md:hidden"
        >
          <div className="w-4 h-0.5 bg-foreground mb-1 transition-all" style={{ transform: sidebarOpen ? "rotate(45deg) translateY(6px)" : "none" }} />
          <div className="w-4 h-0.5 bg-foreground mb-1 transition-all" style={{ opacity: sidebarOpen ? 0 : 1 }} />
          <div className="w-4 h-0.5 bg-foreground transition-all" style={{ transform: sidebarOpen ? "rotate(-45deg) translateY(-6px)" : "none" }} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 select-none">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm hidden sm:block">
            <span className="gradient-text">EduSphere</span>
          </span>
        </div>

        <div className="flex-1" />

        {/* Role Switcher */}
        <div className="relative group">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted/50 hover:bg-muted text-sm font-medium transition-colors">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${role === "teacher" ? "bg-violet-500" : role === "student" ? "bg-cyan-500" : "bg-amber-500"}`} />
            <span className="hidden sm:block">{ROLES.find(r => r.id === role)?.label}</span>
            <span className="sm:hidden text-xs">Role</span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>
          <div className="absolute right-0 top-full mt-1 bg-popover border border-border rounded-xl shadow-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 min-w-44">
            {ROLES.map(r => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm hover:bg-muted transition-colors text-left ${role === r.id ? "bg-muted font-medium" : ""}`}
              >
                <span className={`w-2 h-2 rounded-full ${r.id === "teacher" ? "bg-violet-500" : r.id === "student" ? "bg-cyan-500" : "bg-amber-500"}`} />
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
          <Bell className="w-4 h-4" />
          {notifCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {notifCount}
            </span>
          )}
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
