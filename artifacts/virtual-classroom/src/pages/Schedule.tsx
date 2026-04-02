import { useState } from "react";
import { Clock, MapPin, User, X } from "lucide-react";
import { TIMETABLE, SUBJECTS } from "../data/mockData";

const TIMES = ["9:00", "10:30", "13:00", "14:30"];

export default function Schedule() {
  const [selected, setSelected] = useState<{
    subject: string; topic: string; teacher: string; room: string; time: string; day: string;
  } | null>(null);

  const getSubject = (id: string) => SUBJECTS.find(s => s.id === id);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Weekly Schedule</h1>
        <p className="text-muted-foreground text-sm mt-1">Click any class slot to view details</p>
      </div>

      {/* Timetable Grid */}
      <div className="bg-card border border-card-border rounded-xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="grid grid-cols-6 border-b border-border">
          <div className="p-3 text-xs font-semibold text-muted-foreground bg-muted/30" />
          {TIMETABLE.map(day => (
            <div key={day.day} className="p-3 text-center text-xs font-semibold text-muted-foreground bg-muted/30 border-l border-border">
              {day.day}
            </div>
          ))}
        </div>

        {/* Rows */}
        {TIMES.map(time => (
          <div key={time} className="grid grid-cols-6 border-b border-border last:border-0">
            <div className="p-3 flex items-center justify-center text-xs font-semibold text-muted-foreground bg-muted/10 border-r border-border">
              {time}
            </div>
            {TIMETABLE.map(day => {
              const slot = day.slots.find(s => s.time === time);
              if (!slot) return <div key={day.day} className="border-l border-border" />;
              const subj = getSubject(slot.subject);
              return (
                <button
                  key={day.day}
                  onClick={() => setSelected({ ...slot, day: day.day })}
                  className={`border-l border-border p-2 text-left hover:opacity-80 active:scale-95 transition-all group ${subj?.bg}`}
                >
                  <div className={`text-[11px] font-bold ${subj?.textColor} mb-0.5 truncate`}>{subj?.name}</div>
                  <div className="text-[10px] text-muted-foreground truncate hidden sm:block">{slot.topic}</div>
                  <div className={`text-[9px] mt-0.5 ${subj?.textColor}/60 hidden md:block truncate`}>{slot.teacher}</div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Subject Legend */}
      <div className="flex flex-wrap gap-2">
        {SUBJECTS.map(s => (
          <div key={s.id} className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${s.border} ${s.bg}`}>
            <div className={`w-2 h-2 rounded-full ${s.color}`} />
            <span className={`text-xs font-medium ${s.textColor}`}>{s.name}</span>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-card border border-card-border rounded-2xl shadow-2xl p-6 max-w-sm w-full"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                {(() => {
                  const subj = getSubject(selected.subject);
                  return (
                    <>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${subj?.bg} ${subj?.textColor}`}>
                        {subj?.name}
                      </span>
                      <h3 className="text-lg font-bold mt-2">{selected.topic}</h3>
                    </>
                  );
                })()}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span>{selected.day} at {selected.time}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span>{selected.teacher}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <span>Room {selected.room}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2 font-medium">Materials</p>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium">
                  Lecture Slides
                </button>
                <button className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium">
                  Problem Set
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
