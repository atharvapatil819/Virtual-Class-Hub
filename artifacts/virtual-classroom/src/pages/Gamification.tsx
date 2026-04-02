import { Trophy, Flame, Star, TrendingUp } from "lucide-react";
import { STUDENTS } from "../data/mockData";

function levelBadge(level: number) {
  if (level >= 5) return { icon: "🏆", label: "Champion", color: "text-amber-500 bg-amber-500/10 border-amber-500/20" };
  if (level >= 4) return { icon: "🥇", label: "Gold", color: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20" };
  if (level >= 3) return { icon: "🥈", label: "Silver", color: "text-slate-400 bg-slate-400/10 border-slate-400/20" };
  if (level >= 2) return { icon: "🥉", label: "Bronze", color: "text-amber-700 bg-amber-700/10 border-amber-700/20" };
  return { icon: "⭐", label: "Starter", color: "text-muted-foreground bg-muted border-border" };
}

export default function Gamification({ role }: { role: "teacher" | "student" | "parent" }) {
  const sorted = [...STUDENTS].sort((a, b) => b.xp - a.xp);
  const myStudent = STUDENTS[0]; // Alice for student/parent view
  const myBadge = levelBadge(myStudent.level);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Leaderboard</h1>
        <p className="text-muted-foreground text-sm mt-1">XP points, badges & streaks</p>
      </div>

      {/* My Progress Card (student/parent) */}
      {(role === "student" || role === "parent") && (
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 to-cyan-500 rounded-2xl p-5 text-white shadow-lg">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 rounded-full" />
          <div className="relative flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold flex-shrink-0">
              {myStudent.avatar}
            </div>
            <div className="flex-1">
              <p className="text-white/70 text-xs font-medium">
                {role === "student" ? "Your Profile" : `${myStudent.name}'s Profile`}
              </p>
              <h2 className="font-bold text-xl">{myStudent.name}</h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm font-semibold">{myStudent.xp.toLocaleString()} XP</span>
                <span className="text-white/60">•</span>
                <span className="text-sm">Rank #{myStudent.rank}</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl">{myBadge.icon}</div>
              <p className="text-xs text-white/70 mt-1">{myBadge.label}</p>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="mt-4 relative">
            <div className="flex justify-between text-xs text-white/70 mb-1">
              <span>Level {myStudent.level}</span>
              <span>Level {myStudent.level + 1}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full"
                style={{ width: `${(myStudent.xp % 1000) / 10}%` }}
              />
            </div>
            <p className="text-xs text-white/60 mt-1">{1000 - (myStudent.xp % 1000)} XP to next level</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold">{myStudent.streak}</div>
              <div className="text-xs text-white/70 flex items-center justify-center gap-1">
                <Flame className="w-3 h-3" /> Day Streak
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold">{myStudent.attendance}%</div>
              <div className="text-xs text-white/70">Attendance</div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 text-center">
              <div className="text-xl font-bold">{myStudent.grade}</div>
              <div className="text-xs text-white/70">Grade</div>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="bg-card border border-card-border rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          <h3 className="font-semibold">Full Leaderboard</h3>
        </div>
        <div className="divide-y divide-border">
          {sorted.map((s, i) => {
            const badge = levelBadge(s.level);
            const isMe = s.id === 1 && role === "student";
            return (
              <div
                key={s.id}
                className={`flex items-center gap-3 px-4 py-3 transition-colors ${isMe ? "bg-violet-500/8 dark:bg-violet-500/10" : "hover:bg-muted/30"}`}
              >
                {/* Rank */}
                <div className="w-8 text-center flex-shrink-0">
                  {i === 0 ? <span className="text-xl">🥇</span> :
                   i === 1 ? <span className="text-xl">🥈</span> :
                   i === 2 ? <span className="text-xl">🥉</span> :
                   <span className="text-sm font-bold text-muted-foreground">#{i + 1}</span>}
                </div>

                {/* Avatar */}
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${
                  i === 0 ? "bg-gradient-to-br from-amber-400 to-amber-600" :
                  i === 1 ? "bg-gradient-to-br from-slate-400 to-slate-600" :
                  i === 2 ? "bg-gradient-to-br from-amber-600 to-amber-800" :
                  "bg-gradient-to-br from-violet-500 to-cyan-500"
                }`}>
                  {s.avatar}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold truncate">{s.name}</p>
                    {isMe && <span className="text-[10px] px-1.5 py-0.5 bg-violet-500/15 text-violet-600 dark:text-violet-400 rounded-full font-semibold">You</span>}
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${badge.color}`}>
                      {badge.icon} {badge.label}
                    </span>
                    {s.streak > 0 && (
                      <span className="text-[10px] text-orange-500 flex items-center gap-0.5 font-semibold">
                        <Flame className="w-3 h-3" />{s.streak}d
                      </span>
                    )}
                  </div>
                </div>

                {/* XP Bar */}
                <div className="hidden sm:block w-24">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                      style={{ width: `${(s.xp / 3000) * 100}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground text-right mt-0.5">{s.xp.toLocaleString()} XP</p>
                </div>

                {/* Score */}
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-bold ${s.score >= 90 ? "text-emerald-600" : s.score >= 80 ? "text-cyan-600" : s.score >= 70 ? "text-amber-600" : "text-red-500"}`}>
                    {s.score}%
                  </p>
                  <p className="text-[10px] text-muted-foreground">{s.grade}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
