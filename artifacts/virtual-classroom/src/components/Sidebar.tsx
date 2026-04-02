import {
  LayoutDashboard, Users, ClipboardCheck, BarChart3, Calendar, Megaphone, Trophy, BookOpen, Bot, X
} from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: ("teacher" | "student" | "parent")[];
};

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["teacher", "student", "parent"] },
  { id: "attendance", label: "Attendance", icon: ClipboardCheck, roles: ["teacher", "parent"] },
  { id: "assignments", label: "Assignments", icon: Users, roles: ["teacher", "student"] },
  { id: "analytics", label: "Analytics", icon: BarChart3, roles: ["teacher", "parent"] },
  { id: "schedule", label: "Schedule", icon: Calendar, roles: ["teacher", "student", "parent"] },
  { id: "announcements", label: "Notices", icon: Megaphone, roles: ["teacher", "student", "parent"] },
  { id: "gamification", label: "Leaderboard", icon: Trophy, roles: ["teacher", "student"] },
  { id: "resources", label: "Resources", icon: BookOpen, roles: ["teacher", "student"] },
  { id: "ai", label: "AI Assistant", icon: Bot, roles: ["teacher", "student"] },
];

interface SidebarProps {
  active: string;
  setActive: (id: string) => void;
  role: "teacher" | "student" | "parent";
  open: boolean;
  setOpen: (v: boolean) => void;
}

export default function Sidebar({ active, setActive, role, open, setOpen }: SidebarProps) {
  const items = NAV_ITEMS.filter(n => n.roles.includes(role));

  const handleClick = (id: string) => {
    setActive(id);
    setOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-14 left-0 bottom-0 z-40 w-56 bg-sidebar border-r border-sidebar-border flex flex-col py-3 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Mobile close */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-2 p-1 rounded-md text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent md:hidden transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <nav className="flex flex-col gap-0.5 px-2 flex-1 overflow-y-auto">
          {items.map(item => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left group ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-white" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground"}`} />
                <span>{item.label}</span>
                {item.id === "announcements" && (
                  <span className="ml-auto w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    3
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pt-3 border-t border-sidebar-border mt-2">
          <div className="text-[10px] text-sidebar-foreground/40 uppercase tracking-wider font-semibold mb-2 px-1">
            {role === "teacher" ? "Teacher Admin" : role === "student" ? "Student Portal" : "Parent View"}
          </div>
          <div className="flex items-center gap-2.5 px-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${
              role === "teacher" ? "bg-gradient-to-br from-violet-500 to-purple-600" :
              role === "student" ? "bg-gradient-to-br from-cyan-500 to-blue-600" :
              "bg-gradient-to-br from-amber-500 to-orange-600"
            }`}>
              {role === "teacher" ? "TS" : role === "student" ? "AJ" : "PJ"}
            </div>
            <div>
              <p className="text-[11px] font-medium text-sidebar-foreground">
                {role === "teacher" ? "Dr. Smith" : role === "student" ? "Alice Johnson" : "Mr. Johnson"}
              </p>
              <p className="text-[10px] text-sidebar-foreground/50">
                {role === "teacher" ? "Mathematics" : role === "student" ? "Grade 10 — A+" : "Alice's Parent"}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
