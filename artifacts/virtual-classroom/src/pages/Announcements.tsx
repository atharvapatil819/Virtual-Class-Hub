import { useState } from "react";
import { Pin, Plus, X, Send } from "lucide-react";
import { ANNOUNCEMENTS } from "../data/mockData";

type Priority = "urgent" | "normal" | "info";

const PRIORITY_STYLES: Record<Priority, { emoji: string; label: string; badge: string }> = {
  urgent: { emoji: "🔴", label: "Urgent", badge: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" },
  normal: { emoji: "🟡", label: "Normal", badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
  info: { emoji: "🟢", label: "Info", badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
};

export default function Announcements({ role }: { role: "teacher" | "student" | "parent" }) {
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<Priority | "all">("all");
  const [form, setForm] = useState({ title: "", body: "", priority: "normal" as Priority });

  const filtered = filter === "all" ? announcements : announcements.filter(a => a.priority === filter);

  const handlePost = () => {
    if (!form.title.trim() || !form.body.trim()) return;
    setAnnouncements(prev => [{
      id: Date.now(),
      ...form,
      author: "Dr. Smith",
      time: "just now",
      pinned: false,
    }, ...prev]);
    setForm({ title: "", body: "", priority: "normal" });
    setShowModal(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Notices & Announcements</h1>
          <p className="text-muted-foreground text-sm mt-1">{announcements.length} total announcements</p>
        </div>
        {role === "teacher" && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-sm font-semibold transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Announcement
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "urgent", "normal", "info"] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/70"
            }`}
          >
            {f === "all" ? "All" : `${PRIORITY_STYLES[f].emoji} ${PRIORITY_STYLES[f].label}`}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      <div className="space-y-3">
        {filtered.map(a => {
          const p = PRIORITY_STYLES[a.priority as Priority];
          return (
            <div
              key={a.id}
              className={`bg-card border border-card-border rounded-xl p-4 shadow-sm hover:shadow-md transition-all ${a.pinned ? "gradient-border" : ""}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {a.pinned && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 bg-violet-500/10 text-violet-600 dark:text-violet-400 rounded-full border border-violet-500/20">
                      <Pin className="w-2.5 h-2.5" />Pinned
                    </span>
                  )}
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${p.badge}`}>
                    {p.emoji} {p.label}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0">{a.time}</span>
              </div>
              <h3 className="font-semibold mb-1.5">{a.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{a.body}</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0">
                  {a.author.split(" ").map(w => w[0]).join("").slice(0, 2)}
                </div>
                <span className="text-xs text-muted-foreground">{a.author}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compose Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-card-border rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold">New Announcement</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Priority</label>
                <div className="flex gap-2">
                  {(["urgent", "normal", "info"] as Priority[]).map(p => (
                    <button
                      key={p}
                      onClick={() => setForm(f => ({ ...f, priority: p }))}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        form.priority === p
                          ? PRIORITY_STYLES[p].badge
                          : "border-border text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {PRIORITY_STYLES[p].emoji} {PRIORITY_STYLES[p].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="Announcement title..."
                  className="w-full px-3 py-2 rounded-lg border border-input bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Message</label>
                <textarea
                  value={form.body}
                  onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
                  placeholder="Write your announcement..."
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                />
              </div>

              <button
                onClick={handlePost}
                disabled={!form.title.trim() || !form.body.trim()}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                Post Announcement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
