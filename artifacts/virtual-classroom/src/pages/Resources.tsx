import { useState } from "react";
import { FileText, Video, Link, Upload, Filter } from "lucide-react";
import { RESOURCES, SUBJECTS } from "../data/mockData";

const TYPE_ICONS = {
  pdf: { icon: FileText, color: "text-red-500", bg: "bg-red-500/10" },
  video: { icon: Video, color: "text-blue-500", bg: "bg-blue-500/10" },
  link: { icon: Link, color: "text-violet-500", bg: "bg-violet-500/10" },
};

export default function Resources({ role }: { role: "teacher" | "student" | "parent" }) {
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [showUpload, setShowUpload] = useState(false);

  const filtered = RESOURCES.filter(r => {
    const matchSub = filterSubject === "all" || r.subject === filterSubject;
    const matchType = filterType === "all" || r.type === filterType;
    return matchSub && matchType;
  });

  const getSubject = (id: string) => SUBJECTS.find(s => s.id === id);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Resource Library</h1>
          <p className="text-muted-foreground text-sm mt-1">{RESOURCES.length} materials across all subjects</p>
        </div>
        {role === "teacher" && (
          <button
            onClick={() => setShowUpload(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-sm font-semibold transition-colors shadow-sm"
          >
            <Upload className="w-4 h-4" />
            Upload Resource
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1.5 bg-muted rounded-lg p-1">
          <button
            onClick={() => setFilterSubject("all")}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${filterSubject === "all" ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            All Subjects
          </button>
          {SUBJECTS.map(s => (
            <button
              key={s.id}
              onClick={() => setFilterSubject(filterSubject === s.id ? "all" : s.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${filterSubject === s.id ? `bg-card shadow-sm ${s.textColor}` : "text-muted-foreground hover:text-foreground"}`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-muted rounded-lg p-1">
          {["all", "pdf", "video", "link"].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors ${filterType === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t === "all" ? "All Types" : t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(r => {
          const subj = getSubject(r.subject);
          const typeInfo = TYPE_ICONS[r.type as keyof typeof TYPE_ICONS];
          const TypeIcon = typeInfo.icon;
          return (
            <div
              key={r.id}
              className="bg-card border border-card-border rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group cursor-pointer"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl ${typeInfo.bg} flex items-center justify-center flex-shrink-0`}>
                  <TypeIcon className={`w-5 h-5 ${typeInfo.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{r.title}</p>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${subj?.bg} ${subj?.textColor}`}>
                    {subj?.name}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{r.uploader}</span>
                <span>{r.date}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeInfo.bg} ${typeInfo.color}`}>
                  {r.type.toUpperCase()} {r.size !== "—" ? `• ${r.size}` : ""}
                </span>
                <button className="text-[11px] font-semibold text-primary hover:underline">Open</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-card-border rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-5">Upload Resource</h2>
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center mb-4 hover:border-primary/50 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Drag & drop files here or <span className="text-primary font-semibold">browse</span></p>
              <p className="text-xs text-muted-foreground mt-1">PDF, MP4, or URL — max 500MB</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 py-2 rounded-xl border border-border text-sm font-semibold hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
