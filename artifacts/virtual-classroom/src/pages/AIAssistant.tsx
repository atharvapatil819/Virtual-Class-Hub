import { useState } from "react";
import { Bot, Sparkles, Loader, ChevronDown } from "lucide-react";
import { STUDENTS, AI_QUIZ_QUESTIONS, AI_STUDY_TIPS } from "../data/mockData";

type Tab = "quiz" | "summary" | "tips";

export default function AIAssistant({ role }: { role: "teacher" | "student" | "parent" }) {
  const [activeTab, setActiveTab] = useState<Tab>("quiz");
  const [quizTopic, setQuizTopic] = useState("");
  const [quizQuestions, setQuizQuestions] = useState<string[]>([]);
  const [quizLoading, setQuizLoading] = useState(false);

  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [selectedStudentId, setSelectedStudentId] = useState(1);
  const [tips, setTips] = useState<string[]>([]);
  const [tipsLoading, setTipsLoading] = useState(false);

  const generateQuiz = () => {
    if (!quizTopic.trim()) return;
    setQuizLoading(true);
    setQuizQuestions([]);
    setTimeout(() => {
      const key = quizTopic.toLowerCase();
      const found = Object.keys(AI_QUIZ_QUESTIONS).find(k => key.includes(k) || k.includes(key.split(" ")[0]));
      const questions = found
        ? AI_QUIZ_QUESTIONS[found]
        : [
            `1. Define the core concepts of "${quizTopic}" in your own words.`,
            `2. What are the three most important principles in "${quizTopic}"?`,
            `3. Provide a real-world application of "${quizTopic}".`,
            `4. Compare and contrast two major theories related to "${quizTopic}".`,
            `5. If you were teaching "${quizTopic}" to a beginner, how would you explain it?`,
          ];
      setQuizQuestions(questions);
      setQuizLoading(false);
    }, 1800);
  };

  const generateSummary = () => {
    if (!notes.trim()) return;
    setSummaryLoading(true);
    setSummary("");
    setTimeout(() => {
      const words = notes.split(" ").slice(0, 5).join(" ");
      setSummary(
        `**Lesson Summary — ${new Date().toLocaleDateString()}**\n\n` +
        `This session covered: "${words}..." along with supporting concepts.\n\n` +
        `**Key Takeaways:**\n• The main principle revolves around foundational understanding\n• Students should focus on practical application\n• Cross-disciplinary connections enhance retention\n\n` +
        `**Action Items for Students:**\n• Review the core formulas/definitions before next class\n• Complete the assigned problem set\n• Watch the supplementary video in the resource library\n\n` +
        `**Next Class Preview:** We will build on today's content with more complex problem-solving scenarios.`
      );
      setSummaryLoading(false);
    }, 2000);
  };

  const generateTips = () => {
    setTipsLoading(true);
    setTips([]);
    setTimeout(() => {
      const studentTips = AI_STUDY_TIPS[selectedStudentId] ?? [
        "Stay consistent with daily review sessions.",
        "Use visual aids and concept maps for complex topics.",
        "Practice past papers to build exam confidence.",
      ];
      setTips(studentTips);
      setTipsLoading(false);
    }, 1500);
  };

  const selectedStudent = STUDENTS.find(s => s.id === selectedStudentId);

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">AI Teaching Assistant</h1>
          <p className="text-muted-foreground text-sm mt-1">Powered by EduSphere AI — generate quizzes, summaries & study tips</p>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-1 bg-muted p-1 rounded-xl w-fit">
        {([
          { id: "quiz" as Tab, label: "Quiz Generator" },
          { id: "summary" as Tab, label: "Lesson Summary" },
          { id: "tips" as Tab, label: "Study Tips" },
        ]).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quiz Generator */}
      {activeTab === "quiz" && (
        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-violet-500" />
              <h3 className="font-semibold">Generate Quiz Questions</h3>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={quizTopic}
                onChange={e => setQuizTopic(e.target.value)}
                onKeyDown={e => e.key === "Enter" && generateQuiz()}
                placeholder="Enter topic (e.g. Quadratic Equations, Cell Biology...)"
                className="flex-1 px-3 py-2.5 rounded-xl border border-input bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
              <button
                onClick={generateQuiz}
                disabled={quizLoading || !quizTopic.trim()}
                className="px-4 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {quizLoading ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Ask AI
              </button>
            </div>

            {quizLoading && (
              <div className="mt-4 flex items-center gap-3 p-4 bg-violet-500/5 border border-violet-500/20 rounded-xl">
                <Loader className="w-5 h-5 text-violet-500 animate-spin flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-violet-600 dark:text-violet-400">Generating quiz questions...</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Analyzing curriculum and creating relevant questions</p>
                </div>
              </div>
            )}

            {quizQuestions.length > 0 && (
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-violet-600 dark:text-violet-400">5 Questions — "{quizTopic}"</p>
                  <button
                    onClick={() => { setQuizQuestions([]); setQuizTopic(""); }}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Clear
                  </button>
                </div>
                {quizQuestions.map((q, i) => (
                  <div key={i} className="p-3.5 bg-muted/40 rounded-xl border border-border text-sm leading-relaxed hover:bg-muted/60 transition-colors">
                    {q}
                  </div>
                ))}
                <button className="w-full mt-2 py-2.5 border border-dashed border-primary/40 text-primary hover:bg-primary/5 rounded-xl text-sm font-medium transition-colors">
                  Export to PDF
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lesson Summary */}
      {activeTab === "summary" && (
        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-cyan-500" />
              <h3 className="font-semibold">Auto-Generate Lesson Summary</h3>
            </div>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Paste your lesson notes here and the AI will generate a clean summary with key takeaways for students..."
              rows={5}
              className="w-full px-3 py-2.5 rounded-xl border border-input bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
            />
            <button
              onClick={generateSummary}
              disabled={summaryLoading || !notes.trim()}
              className="mt-3 w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:opacity-90 text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {summaryLoading ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate Summary
            </button>
          </div>

          {summaryLoading && (
            <div className="flex items-center gap-3 p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl">
              <Loader className="w-5 h-5 text-cyan-500 animate-spin flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">Processing lesson notes...</p>
                <p className="text-xs text-muted-foreground mt-0.5">Extracting key concepts and action items</p>
              </div>
            </div>
          )}

          {summary && (
            <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Bot className="w-4 h-4 text-cyan-500" />
                <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">AI-Generated Summary</span>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {summary.split("\n").map((line, i) => (
                  <p key={i} className={`text-sm leading-relaxed ${line.startsWith("**") ? "font-semibold mt-3 mb-1" : "text-muted-foreground"} ${line.startsWith("•") ? "ml-3" : ""}`}>
                    {line.replace(/\*\*/g, "")}
                  </p>
                ))}
              </div>
              <button className="mt-4 w-full py-2 border border-dashed border-cyan-500/40 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/5 rounded-xl text-sm font-medium transition-colors">
                Share with Students
              </button>
            </div>
          )}
        </div>
      )}

      {/* Study Tips */}
      {activeTab === "tips" && (
        <div className="space-y-4">
          <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <h3 className="font-semibold">Personalized Study Tips</h3>
            </div>

            <div className="relative mb-4">
              <select
                value={selectedStudentId}
                onChange={e => { setSelectedStudentId(Number(e.target.value)); setTips([]); }}
                className="w-full px-3 py-2.5 rounded-xl border border-input bg-muted/30 text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
              >
                {STUDENTS.map(s => (
                  <option key={s.id} value={s.id}>{s.name} — {s.grade} (Attendance: {s.attendance}%)</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>

            {selectedStudent && (
              <div className="p-3 bg-muted/40 rounded-xl mb-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {selectedStudent.avatar}
                </div>
                <div className="text-xs">
                  <p className="font-semibold">{selectedStudent.name}</p>
                  <p className="text-muted-foreground">Score: {selectedStudent.score}% · Attendance: {selectedStudent.attendance}% · XP: {selectedStudent.xp.toLocaleString()}</p>
                </div>
              </div>
            )}

            <button
              onClick={generateTips}
              disabled={tipsLoading}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white rounded-xl text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {tipsLoading ? <Loader className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate Personalized Tips
            </button>
          </div>

          {tipsLoading && (
            <div className="flex items-center gap-3 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
              <Loader className="w-5 h-5 text-emerald-500 animate-spin flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Analyzing student performance data...</p>
                <p className="text-xs text-muted-foreground mt-0.5">Creating personalized recommendations</p>
              </div>
            </div>
          )}

          {tips.length > 0 && (
            <div className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Bot className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Tips for {selectedStudent?.name.split(" ")[0]}
                </span>
              </div>
              <div className="space-y-3">
                {tips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full py-2 border border-dashed border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/5 rounded-xl text-sm font-medium transition-colors">
                Send to Student & Parent
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
