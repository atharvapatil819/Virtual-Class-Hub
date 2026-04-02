import { STUDENTS, WEEKLY_ENGAGEMENT, SUBJECTS } from "../data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, RadialBarChart, RadialBar, Legend, CartesianGrid
} from "recharts";

const top5 = [...STUDENTS].sort((a, b) => b.score - a.score).slice(0, 5);

const subjectAvg = SUBJECTS.map(s => ({
  name: s.name.replace("Comp. Sci.", "CS"),
  avg: Math.floor(70 + Math.random() * 25),
  fill: s.color.replace("bg-", "").split("-")[0],
}));

const radialData = [
  { name: "Class Avg", value: 82, fill: "#8b5cf6" },
  { name: "Completion", value: 67, fill: "#06b6d4" },
  { name: "Attendance", value: 88, fill: "#10b981" },
];

const COLORS: Record<string, string> = {
  violet: "#8b5cf6",
  cyan: "#06b6d4",
  emerald: "#10b981",
  amber: "#f59e0b",
  pink: "#ec4899",
};

export default function Analytics() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">Real-time class performance insights</p>
      </div>

      {/* Radial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: "Class Average", value: 82, color: "#8b5cf6", sub: "+3.2% vs last week" },
          { label: "Assignment Completion", value: 67, color: "#06b6d4", sub: "8 pending review" },
          { label: "Avg Attendance", value: 88, color: "#10b981", sub: "2 students at risk" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-card border border-card-border rounded-xl p-4 shadow-sm flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="14" fill="none"
                  stroke={kpi.color} strokeWidth="3"
                  strokeDasharray={`${kpi.value * 0.879} 87.9`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold">{kpi.value}%</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">{kpi.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{kpi.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top 5 Students Bar Chart */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-1">Top 5 Students by Score</h3>
          <p className="text-xs text-muted-foreground mb-4">Overall performance ranking</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={top5} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis
                type="category" dataKey="name"
                tick={{ fontSize: 11, fill: "hsl(var(--foreground))" }}
                width={90}
                axisLine={false} tickLine={false}
                tickFormatter={(v: string) => v.split(" ")[0] + " " + v.split(" ")[1]?.[0] + "."}
              />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Bar dataKey="score" fill="#8b5cf6" radius={[0, 4, 4, 0]}>
                {top5.map((_, i) => (
                  <rect key={i} fill={["#8b5cf6", "#7c3aed", "#6d28d9", "#5b21b6", "#4c1d95"][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Engagement Line */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-1">Weekly Engagement Trend</h3>
          <p className="text-xs text-muted-foreground mb-4">Engagement & attendance over the week</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={WEEKLY_ENGAGEMENT}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line type="monotone" dataKey="engagement" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 3 }} name="Engagement %" />
              <Line type="monotone" dataKey="attendance" stroke="#06b6d4" strokeWidth={2.5} dot={{ fill: "#06b6d4", r: 3 }} name="Attendance %" />
              <Line type="monotone" dataKey="assignments" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981", r: 3 }} name="Assignments" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Performance */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-1">Average Score by Subject</h3>
          <p className="text-xs text-muted-foreground mb-4">Class average across subjects</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={subjectAvg}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Bar dataKey="avg" radius={[4, 4, 0, 0]}>
                {subjectAvg.map((s, i) => (
                  <rect key={i} fill={COLORS[s.fill] ?? "#8b5cf6"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Student Score Distribution */}
        <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-1">Score Distribution</h3>
          <p className="text-xs text-muted-foreground mb-3">All 12 students ranked by performance</p>
          <div className="space-y-2">
            {[...STUDENTS].sort((a, b) => b.score - a.score).map((s, i) => (
              <div key={s.id} className="flex items-center gap-2.5">
                <span className="text-[11px] text-muted-foreground w-4 text-right flex-shrink-0">#{i + 1}</span>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0">
                  {s.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[11px] font-medium">{s.name.split(" ")[0]}</span>
                    <span className={`text-[11px] font-bold ${s.score >= 90 ? "text-emerald-600" : s.score >= 80 ? "text-cyan-600" : s.score >= 70 ? "text-amber-600" : "text-red-500"}`}>
                      {s.score}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${s.score}%`,
                        background: s.score >= 90 ? "#10b981" : s.score >= 80 ? "#06b6d4" : s.score >= 70 ? "#f59e0b" : "#ef4444"
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
