import { useState } from "react";
import { Check, X, AlertTriangle, UserCheck } from "lucide-react";
import { STUDENTS, ATTENDANCE_HEATMAP } from "../data/mockData";

export default function Attendance() {
  const [present, setPresent] = useState<Set<number>>(
    new Set(STUDENTS.filter(s => s.attendance >= 80).map(s => s.id))
  );
  const [selectedStudent, setSelectedStudent] = useState<typeof STUDENTS[0] | null>(null);

  const toggleStudent = (id: number) => {
    setPresent(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const markAll = (v: boolean) => {
    if (v) setPresent(new Set(STUDENTS.map(s => s.id)));
    else setPresent(new Set());
  };

  const presentCount = present.size;
  const pct = Math.round((presentCount / STUDENTS.length) * 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Attendance</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => markAll(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <UserCheck className="w-4 h-4" />
            Mark All Present
          </button>
          <button
            onClick={() => markAll(false)}
            className="flex items-center gap-2 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <X className="w-4 h-4" />
            Mark All Absent
          </button>
        </div>
      </div>

      {/* Summary Bar */}
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Today's Attendance</span>
          <span className="text-2xl font-bold">{presentCount} <span className="text-muted-foreground text-base font-normal">/ {STUDENTS.length}</span></span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: pct >= 90 ? "#10b981" : pct >= 75 ? "#f59e0b" : "#ef4444"
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{pct}% present</span>
          <span>{STUDENTS.length - presentCount} absent</span>
        </div>
      </div>

      {/* Seating Grid */}
      <div className="bg-card border border-card-border rounded-xl p-4 shadow-sm">
        <h3 className="font-semibold mb-3">Seating Grid</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {STUDENTS.map(s => {
            const isPresent = present.has(s.id);
            const lowAttn = s.attendance < 75;
            return (
              <button
                key={s.id}
                onClick={() => { toggleStudent(s.id); setSelectedStudent(s); }}
                className={`relative flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all hover:scale-105 active:scale-100 ${
                  isPresent
                    ? "border-emerald-500/50 bg-emerald-500/10"
                    : "border-red-500/50 bg-red-500/10"
                }`}
              >
                {lowAttn && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-2.5 h-2.5 text-white" />
                  </span>
                )}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  isPresent ? "bg-emerald-500" : "bg-red-400"
                }`}>
                  {s.avatar}
                </div>
                <span className="text-[10px] font-medium text-center leading-tight">{s.name.split(" ")[0]}</span>
                <span className={`text-[9px] font-semibold ${isPresent ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                  {isPresent ? "Present" : "Absent"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed List with Heatmap */}
      <div className="bg-card border border-card-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold">30-Day Attendance Overview</h3>
        </div>
        <div className="divide-y divide-border">
          {STUDENTS.map(s => {
            const isPresent = present.has(s.id);
            const lowAttn = s.attendance < 75;
            return (
              <div key={s.id} className="p-3 flex items-center gap-3 hover:bg-muted/30 transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0 ${
                  isPresent ? "bg-emerald-500" : "bg-red-400"
                }`}>
                  {s.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{s.name}</p>
                    {lowAttn && (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-amber-500/15 text-amber-600 dark:text-amber-400 rounded-full flex items-center gap-1">
                        <AlertTriangle className="w-2.5 h-2.5" /> Low
                      </span>
                    )}
                  </div>
                  {/* Mini heatmap */}
                  <div className="flex gap-0.5 mt-1.5">
                    {ATTENDANCE_HEATMAP.slice(0, 20).map((day, i) => (
                      <div
                        key={i}
                        title={`Day ${day.day}: ${day.present ? "Present" : "Absent"}`}
                        className={`w-2.5 h-2.5 rounded-sm ${day.present ? "bg-emerald-500" : "bg-red-400/50"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-sm font-bold ${lowAttn ? "text-red-500" : s.attendance >= 90 ? "text-emerald-600" : "text-amber-600"}`}>
                    {s.attendance}%
                  </div>
                  <div className="mt-1">
                    {isPresent
                      ? <span className="flex items-center gap-0.5 text-[10px] text-emerald-600"><Check className="w-3 h-3" />Today</span>
                      : <span className="flex items-center gap-0.5 text-[10px] text-red-500"><X className="w-3 h-3" />Absent</span>
                    }
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
