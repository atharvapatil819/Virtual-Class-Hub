import { Users, BookOpen, CheckSquare, TrendingUp, Award, Clock, AlertTriangle } from "lucide-react";
import { STUDENTS, ASSIGNMENTS, ANNOUNCEMENTS, WEEKLY_ENGAGEMENT } from "../data/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

interface DashboardProps {
  role: "teacher" | "student" | "parent";
  setActive: (id: string) => void;
}

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  sub?: string;
  color: string;
}) {
  return (
    <div className="bg-card border border-card-border rounded-xl p-4 flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
        <p className="text-xl font-bold mt-0.5">{value}</p>
        {sub && <p className="text-[11px] text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard({ role, setActive }: DashboardProps) {
  const student = STUDENTS[0];
  const assignmentsCompleted = ASSIGNMENTS.filter(a => a.stage === "graded" || a.stage === "submitted").length;
  const totalAssignments = ASSIGNMENTS.length;
  const lowAttendance = STUDENTS.filter(s => s.attendance < 75).length;

  const completionData = [
    { name: "Graded", value: ASSIGNMENTS.filter(a => a.stage === "graded").length },
    { name: "Submitted", value: ASSIGNMENTS.filter(a => a.stage === "submitted").length },
    { name: "In Progress", value: ASSIGNMENTS.filter(a => a.stage === "in_progress").length },
    { name: "Assigned", value: ASSIGNMENTS.filter(a => a.stage === "assigned").length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          {role === "teacher" ? "Teacher Dashboard" : role === "student" ? `Welcome back, ${student.name.split(" ")[0]}` : "Parent Overview"}
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stats Grid */}
      {role === "teacher" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard icon={Users} label="Total Students" value={STUDENTS.length} sub="Grade 10 — Section A" color="bg-violet-500" />
          <StatCard icon={CheckSquare} label="Submissions" value={`${assignmentsCompleted}/${totalAssignments}`} sub="this week" color="bg-cyan-500" />
          <StatCard icon={TrendingUp} label="Class Average" value="82.4%" sub="+3.2% from last week" color="bg-emerald-500" />
          <StatCard icon={AlertTriangle} label="Low Attendance" value={lowAttendance} sub="students below 75%" color="bg-amber-500" />
        </div>
      )}

      {role === "student" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard icon={Award} label="Your Grade" value={student.grade} sub="Top of class" color="bg-violet-500" />
          <StatCard icon={TrendingUp} label="XP Points" value={student.xp.toLocaleString()} sub={`Level ${student.level}`} color="bg-cyan-500" />
          <StatCard icon={Clock} label="Streak" value={`${student.streak} days`} sub="Keep going!" color="bg-emerald-500" />
          <StatCard icon={CheckSquare} label="Attendance" value={`${student.attendance}%`} sub="This month" color="bg-amber-500" />
        </div>
      )}

      {role === "parent" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard icon={Award} label="Alice's Grade" value="A+" sub="Rank 1 in class" color="bg-violet-500" />
          <StatCard icon={CheckSquare} label="Attendance" value="96%" sub="Excellent!" color="bg-emerald-500" />
          <StatCard icon={BookOpen} label="Assignments" value="12/12" sub="All submitted" color="bg-cyan-500" />
          <StatCard icon={Clock} label="Study Streak" value="14 days" sub="Outstanding!" color="bg-amber-500" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Engagement Chart */}
        <div className="lg:col-span-2 bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Weekly Engagement</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Attendance & activity trend</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={WEEKLY_ENGAGEMENT}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line type="monotone" dataKey="engagement" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 4 }} name="Engagement %" />
              <Line type="monotone" dataKey="attendance" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: "#06b6d4", r: 4 }} name="Attendance %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Assignment Completion Pie */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-1">Assignment Status</h3>
          <p className="text-xs text-muted-foreground mb-3">All assignments breakdown</p>
          <div className="flex justify-center">
            <PieChart width={140} height={140}>
              <Pie data={completionData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} paddingAngle={3} dataKey="value">
                {completionData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-1.5 mt-2">
            {completionData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Announcements */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Recent Notices</h3>
            <button onClick={() => setActive("announcements")} className="text-xs text-primary hover:underline">View all</button>
          </div>
          <div className="space-y-2">
            {ANNOUNCEMENTS.slice(0, 3).map(a => (
              <div key={a.id} className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-muted/50 transition-colors">
                <span className={`mt-0.5 text-base ${a.priority === "urgent" ? "text-red-500" : a.priority === "normal" ? "text-amber-500" : "text-emerald-500"}`}>
                  {a.priority === "urgent" ? "🔴" : a.priority === "normal" ? "🟡" : "🟢"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.author} · {a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Students or My Progress */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">{role === "student" ? "Class Leaderboard" : "Top Performers"}</h3>
            <button onClick={() => setActive("gamification")} className="text-xs text-primary hover:underline">View all</button>
          </div>
          <div className="space-y-2">
            {STUDENTS.slice(0, 5).map((s, i) => (
              <div key={s.id} className={`flex items-center gap-2.5 p-2 rounded-lg ${s.id === 1 && role === "student" ? "bg-violet-500/10 border border-violet-500/20" : "hover:bg-muted/50"} transition-colors`}>
                <span className="text-sm font-bold w-5 text-center text-muted-foreground">
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`}
                </span>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                  {s.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{s.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" style={{ width: `${s.score}%` }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-7 text-right">{s.score}%</span>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-violet-500">{s.xp.toLocaleString()} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
