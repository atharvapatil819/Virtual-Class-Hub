import { useState } from "react";
import { Clock, GripVertical, ChevronRight } from "lucide-react";
import { ASSIGNMENTS, STUDENTS, SUBJECTS } from "../data/mockData";

type Stage = "assigned" | "in_progress" | "submitted" | "graded";

const STAGES: { id: Stage; label: string; color: string; bg: string }[] = [
  { id: "assigned", label: "Assigned", color: "text-slate-500", bg: "bg-slate-500/10 border-slate-500/20" },
  { id: "in_progress", label: "In Progress", color: "text-amber-500", bg: "bg-amber-500/10 border-amber-500/20" },
  { id: "submitted", label: "Submitted", color: "text-cyan-500", bg: "bg-cyan-500/10 border-cyan-500/20" },
  { id: "graded", label: "Graded", color: "text-emerald-500", bg: "bg-emerald-500/10 border-emerald-500/20" },
];

function daysUntil(date: Date) {
  const diff = Math.ceil((date.getTime() - Date.now()) / 86400000);
  return diff;
}

function DueLabel({ date }: { date: Date }) {
  const days = daysUntil(date);
  if (days < 0) return <span className="text-[10px] font-semibold text-red-500">Overdue {Math.abs(days)}d</span>;
  if (days === 0) return <span className="text-[10px] font-semibold text-red-500">Due Today!</span>;
  if (days <= 2) return <span className="text-[10px] font-semibold text-amber-500">Due in {days}d</span>;
  return <span className="text-[10px] font-semibold text-emerald-600">Due in {days}d</span>;
}

export default function Assignments({ role }: { role: "teacher" | "student" | "parent" }) {
  const [items, setItems] = useState(ASSIGNMENTS);
  const [dragging, setDragging] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<Stage | null>(null);

  const moveCard = (id: number, toStage: Stage) => {
    setItems(prev => prev.map(a => a.id === id ? { ...a, stage: toStage } : a));
  };

  const handleDrop = (stage: Stage) => {
    if (dragging !== null) {
      moveCard(dragging, stage);
      setDragging(null);
      setDragOver(null);
    }
  };

  const getSubject = (id: string) => SUBJECTS.find(s => s.id === id);
  const getStudent = (id: number) => STUDENTS.find(s => s.id === id);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Assignments</h1>
          <p className="text-muted-foreground text-sm mt-1">Kanban board — click or drag to move cards</p>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground">{items.length} total</span>
          <span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">{items.filter(a => a.stage === "graded").length} graded</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {STAGES.map(stage => {
          const stageItems = items.filter(a => a.stage === stage.id);
          return (
            <div
              key={stage.id}
              className={`rounded-xl border-2 transition-all ${dragOver === stage.id ? "border-primary/50 bg-primary/5 scale-[1.01]" : "border-transparent bg-muted/30"}`}
              onDragOver={e => { e.preventDefault(); setDragOver(stage.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop(stage.id)}
            >
              {/* Column header */}
              <div className={`px-3 py-2.5 rounded-t-xl border ${stage.bg} flex items-center justify-between`}>
                <span className={`text-sm font-semibold ${stage.color}`}>{stage.label}</span>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${stage.bg} ${stage.color}`}>{stageItems.length}</span>
              </div>

              {/* Cards */}
              <div className="p-2 space-y-2 min-h-32">
                {stageItems.map(item => {
                  const subj = getSubject(item.subject);
                  const student = getStudent(item.studentId);
                  const days = daysUntil(item.dueDate);
                  return (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={() => setDragging(item.id)}
                      onDragEnd={() => { setDragging(null); setDragOver(null); }}
                      className={`bg-card border border-card-border rounded-lg p-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group ${dragging === item.id ? "opacity-40 rotate-1" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                          <GripVertical className="w-3.5 h-3.5 text-muted-foreground/40 flex-shrink-0 group-hover:text-muted-foreground transition-colors" />
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${subj?.bg} ${subj?.textColor} flex-shrink-0`}>
                            {subj?.name}
                          </span>
                        </div>
                        <DueLabel date={item.dueDate} />
                      </div>
                      <p className="text-[13px] font-medium mb-2 leading-snug">{item.title}</p>
                      {item.stage === "graded" && item.score && (
                        <div className="mb-2 flex items-center gap-1.5">
                          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.score}%` }} />
                          </div>
                          <span className="text-[11px] font-bold text-emerald-600">{item.score}%</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[9px] font-bold">
                            {student?.avatar}
                          </div>
                          <span className="text-[11px] text-muted-foreground">{student?.name.split(" ")[0]}</span>
                        </div>
                        {/* Move buttons */}
                        <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          {STAGES.filter(s => s.id !== stage.id).map(s => (
                            <button
                              key={s.id}
                              onClick={() => moveCard(item.id, s.id)}
                              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${s.bg} ${s.color} hover:opacity-80 transition-opacity flex items-center gap-0.5`}
                            >
                              <ChevronRight className="w-2.5 h-2.5" />{s.label.split(" ")[0]}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
