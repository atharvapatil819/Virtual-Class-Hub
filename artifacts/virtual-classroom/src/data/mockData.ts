export const SUBJECTS = [
  { id: "math", name: "Mathematics", color: "bg-violet-500", textColor: "text-violet-500", border: "border-violet-500/30", bg: "bg-violet-500/10" },
  { id: "science", name: "Science", color: "bg-cyan-500", textColor: "text-cyan-500", border: "border-cyan-500/30", bg: "bg-cyan-500/10" },
  { id: "english", name: "English", color: "bg-emerald-500", textColor: "text-emerald-500", border: "border-emerald-500/30", bg: "bg-emerald-500/10" },
  { id: "history", name: "History", color: "bg-amber-500", textColor: "text-amber-500", border: "border-amber-500/30", bg: "bg-amber-500/10" },
  { id: "cs", name: "Comp. Sci.", color: "bg-pink-500", textColor: "text-pink-500", border: "border-pink-500/30", bg: "bg-pink-500/10" },
];

export const STUDENTS = [
  { id: 1, name: "Alice Johnson", avatar: "AJ", grade: "A+", score: 98, xp: 2840, level: 5, streak: 14, attendance: 96, rank: 1 },
  { id: 2, name: "Bob Martinez", avatar: "BM", grade: "A", score: 92, xp: 2450, level: 4, streak: 7, attendance: 88, rank: 2 },
  { id: 3, name: "Carol Chen", avatar: "CC", grade: "A", score: 91, xp: 2380, level: 4, streak: 21, attendance: 94, rank: 3 },
  { id: 4, name: "David Kim", avatar: "DK", grade: "B+", score: 87, xp: 1920, level: 3, streak: 5, attendance: 78, rank: 4 },
  { id: 5, name: "Emma Wilson", avatar: "EW", grade: "B+", score: 85, xp: 1850, level: 3, streak: 9, attendance: 91, rank: 5 },
  { id: 6, name: "Frank Liu", avatar: "FL", grade: "B", score: 82, xp: 1640, level: 3, streak: 3, attendance: 72, rank: 6 },
  { id: 7, name: "Grace Park", avatar: "GP", grade: "B", score: 80, xp: 1530, level: 2, streak: 0, attendance: 68, rank: 7 },
  { id: 8, name: "Henry Brown", avatar: "HB", grade: "C+", score: 76, xp: 1280, level: 2, streak: 2, attendance: 74, rank: 8 },
  { id: 9, name: "Isla Davis", avatar: "ID", grade: "C+", score: 74, xp: 1190, level: 2, streak: 11, attendance: 85, rank: 9 },
  { id: 10, name: "Jack Thompson", avatar: "JT", grade: "C", score: 70, xp: 980, level: 1, streak: 1, attendance: 62, rank: 10 },
  { id: 11, name: "Kate Anderson", avatar: "KA", grade: "B-", score: 78, xp: 1420, level: 2, streak: 4, attendance: 80, rank: 11 },
  { id: 12, name: "Liam Scott", avatar: "LS", grade: "C-", score: 65, xp: 720, level: 1, streak: 0, attendance: 58, rank: 12 },
];

export const TIMETABLE = [
  { day: "Mon", slots: [
    { time: "9:00", subject: "math", topic: "Quadratic Equations", teacher: "Dr. Smith", room: "A101" },
    { time: "10:30", subject: "science", topic: "Cell Biology", teacher: "Prof. Lee", room: "Lab 2" },
    { time: "13:00", subject: "english", topic: "Shakespeare Sonnets", teacher: "Ms. Brown", room: "B204" },
    { time: "14:30", subject: "cs", topic: "Data Structures", teacher: "Mr. Patel", room: "C301" },
  ]},
  { day: "Tue", slots: [
    { time: "9:00", subject: "history", topic: "World War II", teacher: "Dr. Taylor", room: "B102" },
    { time: "10:30", subject: "math", topic: "Trigonometry", teacher: "Dr. Smith", room: "A101" },
    { time: "13:00", subject: "cs", topic: "Algorithms", teacher: "Mr. Patel", room: "C301" },
    { time: "14:30", subject: "science", topic: "Chemistry Bonds", teacher: "Prof. Lee", room: "Lab 1" },
  ]},
  { day: "Wed", slots: [
    { time: "9:00", subject: "english", topic: "Essay Writing", teacher: "Ms. Brown", room: "B204" },
    { time: "10:30", subject: "history", topic: "Cold War", teacher: "Dr. Taylor", room: "B102" },
    { time: "13:00", subject: "math", topic: "Calculus Intro", teacher: "Dr. Smith", room: "A101" },
    { time: "14:30", subject: "science", topic: "Newton's Laws", teacher: "Prof. Lee", room: "Lab 2" },
  ]},
  { day: "Thu", slots: [
    { time: "9:00", subject: "cs", topic: "Web Development", teacher: "Mr. Patel", room: "C301" },
    { time: "10:30", subject: "english", topic: "Poetry Analysis", teacher: "Ms. Brown", room: "B204" },
    { time: "13:00", subject: "history", topic: "Renaissance Art", teacher: "Dr. Taylor", room: "B102" },
    { time: "14:30", subject: "math", topic: "Statistics", teacher: "Dr. Smith", room: "A101" },
  ]},
  { day: "Fri", slots: [
    { time: "9:00", subject: "science", topic: "Ecosystems", teacher: "Prof. Lee", room: "Lab 1" },
    { time: "10:30", subject: "cs", topic: "AI Fundamentals", teacher: "Mr. Patel", room: "C301" },
    { time: "13:00", subject: "english", topic: "Novel Study", teacher: "Ms. Brown", room: "B204" },
    { time: "14:30", subject: "history", topic: "Ancient Civilizations", teacher: "Dr. Taylor", room: "B102" },
  ]},
];

export const ASSIGNMENTS = [
  { id: 1, title: "Quadratic Equations Quiz", subject: "math", dueDate: new Date(Date.now() + 2 * 86400000), stage: "graded", studentId: 1, score: 95 },
  { id: 2, title: "Cell Mitosis Report", subject: "science", dueDate: new Date(Date.now() + 1 * 86400000), stage: "submitted", studentId: 2 },
  { id: 3, title: "Shakespeare Essay", subject: "english", dueDate: new Date(Date.now() + 3 * 86400000), stage: "in_progress", studentId: 3 },
  { id: 4, title: "Binary Tree Implementation", subject: "cs", dueDate: new Date(Date.now() + 5 * 86400000), stage: "assigned", studentId: 4 },
  { id: 5, title: "WWII Timeline", subject: "history", dueDate: new Date(Date.now() + 4 * 86400000), stage: "assigned", studentId: 5 },
  { id: 6, title: "Trigonometry Problem Set", subject: "math", dueDate: new Date(Date.now() + 6 * 86400000), stage: "assigned", studentId: 6 },
  { id: 7, title: "Chemistry Lab Report", subject: "science", dueDate: new Date(Date.now() - 1 * 86400000), stage: "graded", studentId: 7, score: 78 },
  { id: 8, title: "Poetry Analysis", subject: "english", dueDate: new Date(Date.now() + 1 * 86400000), stage: "in_progress", studentId: 8 },
  { id: 9, title: "Renaissance Research Paper", subject: "history", dueDate: new Date(Date.now() + 7 * 86400000), stage: "assigned", studentId: 9 },
  { id: 10, title: "Algorithm Complexity", subject: "cs", dueDate: new Date(Date.now() + 2 * 86400000), stage: "submitted", studentId: 10 },
  { id: 11, title: "Statistics Project", subject: "math", dueDate: new Date(Date.now() + 8 * 86400000), stage: "assigned", studentId: 11 },
  { id: 12, title: "Ecosystem Diagram", subject: "science", dueDate: new Date(Date.now() + 3 * 86400000), stage: "in_progress", studentId: 12 },
];

export const ANNOUNCEMENTS = [
  { id: 1, title: "Parent-Teacher Conference Next Week", body: "Please sign up for a 15-min slot via the portal. Slots open Monday 9AM.", priority: "urgent", author: "Principal Davis", time: "2h ago", pinned: true },
  { id: 2, title: "Science Fair Registration Open", body: "Students interested in participating in the Annual Science Fair should register by Friday. Teams of 2-3.", priority: "normal", author: "Prof. Lee", time: "5h ago", pinned: true },
  { id: 3, title: "New Study Resources Added", body: "Khan Academy resources for Calculus and Statistics have been added to the library. Check the Resources tab.", priority: "info", author: "Mr. Patel", time: "1d ago", pinned: false },
  { id: 4, title: "Library Hours Extended", body: "Library will be open until 8PM on weekdays for exam season. Quiet study rooms available.", priority: "info", author: "Library Staff", time: "2d ago", pinned: false },
  { id: 5, title: "Math Olympiad Team Selection", body: "Try-outs for the Regional Math Olympiad team this Thursday 3PM in Room A101.", priority: "normal", author: "Dr. Smith", time: "3d ago", pinned: false },
];

export const RESOURCES = [
  { id: 1, title: "Calculus Reference Sheet", subject: "math", type: "pdf", size: "2.4 MB", uploader: "Dr. Smith", date: "2 days ago" },
  { id: 2, title: "Cell Biology Video Lecture", subject: "science", type: "video", size: "145 MB", uploader: "Prof. Lee", date: "1 week ago" },
  { id: 3, title: "Shakespeare Complete Works", subject: "english", type: "pdf", size: "8.1 MB", uploader: "Ms. Brown", date: "3 days ago" },
  { id: 4, title: "WWII Documentary Series", subject: "history", type: "video", size: "2.3 GB", uploader: "Dr. Taylor", date: "2 weeks ago" },
  { id: 5, title: "Python Crash Course", subject: "cs", type: "link", size: "—", uploader: "Mr. Patel", date: "1 day ago" },
  { id: 6, title: "Statistics Formula Guide", subject: "math", type: "pdf", size: "1.2 MB", uploader: "Dr. Smith", date: "4 days ago" },
  { id: 7, title: "Chemistry Lab Safety Rules", subject: "science", type: "pdf", size: "0.8 MB", uploader: "Prof. Lee", date: "1 week ago" },
  { id: 8, title: "Essay Writing Toolkit", subject: "english", type: "link", size: "—", uploader: "Ms. Brown", date: "5 days ago" },
  { id: 9, title: "Ancient Civilizations Maps", subject: "history", type: "pdf", size: "4.6 MB", uploader: "Dr. Taylor", date: "2 days ago" },
  { id: 10, title: "Data Structures Cheat Sheet", subject: "cs", type: "pdf", size: "0.5 MB", uploader: "Mr. Patel", date: "3 days ago" },
];

export const WEEKLY_ENGAGEMENT = [
  { day: "Mon", engagement: 82, assignments: 8, attendance: 91 },
  { day: "Tue", engagement: 75, assignments: 12, attendance: 88 },
  { day: "Wed", engagement: 90, assignments: 6, attendance: 94 },
  { day: "Thu", engagement: 68, assignments: 14, attendance: 83 },
  { day: "Fri", engagement: 78, assignments: 9, attendance: 87 },
];

export const ATTENDANCE_HEATMAP = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  present: Math.random() > 0.15,
}));

export const AI_QUIZ_QUESTIONS: Record<string, string[]> = {
  "quadratic equations": [
    "1. What is the quadratic formula and when do you apply it?",
    "2. Solve: x² - 5x + 6 = 0 using factoring.",
    "3. A ball is thrown upward with height h = -16t² + 64t + 5. When does it hit the ground?",
    "4. What is the discriminant and what does it tell us about solutions?",
    "5. Graph y = 2x² - 4x + 1 and identify vertex and axis of symmetry.",
  ],
  "cell biology": [
    "1. Describe the difference between prokaryotic and eukaryotic cells.",
    "2. Explain the role of mitochondria in cellular respiration.",
    "3. What are the phases of mitosis in order?",
    "4. How does the cell membrane maintain homeostasis?",
    "5. Compare and contrast active and passive transport.",
  ],
  "world war 2": [
    "1. What were the main causes of World War II?",
    "2. Explain the significance of the D-Day invasion.",
    "3. How did the Manhattan Project change the course of history?",
    "4. What was the Holocaust and why is it historically significant?",
    "5. Describe the geopolitical changes after the war's end in 1945.",
  ],
};

export const AI_STUDY_TIPS: Record<number, string[]> = {
  1: ["Excellent performance! Try teaching concepts to peers to deepen mastery.", "Explore advanced problem sets beyond the curriculum.", "Consider joining math olympiad competitions."],
  2: ["Focus on consistent daily review of key formulas.", "Your attendance has dipped recently — aim for 95%+.", "Try spaced repetition for vocabulary retention."],
  3: ["Great streak! Maintain momentum with 30-min daily review sessions.", "Your writing skills are strong — consider the essay competition.", "Practice timed problem-solving for exam prep."],
  4: ["Attendance at 78% is affecting learning continuity. Aim for 85%+.", "Break study sessions into 25-min Pomodoro blocks.", "Use Khan Academy videos for math concepts."],
  5: ["Strong consistent effort! Consider forming a study group.", "Your science scores can improve with more lab practice.", "Review notes within 24 hours of class for better retention."],
  6: ["Attendance needs attention — schedule it like a meeting.", "Find a study buddy for accountability.", "Focus on understanding concepts before memorizing formulas."],
  7: ["Streaks matter — try to rebuild your attendance streak.", "Practice past exam papers under timed conditions.", "Seek teacher office hours for personalized help."],
  8: ["Good improvement trend! Keep it up.", "Math needs focused practice — try 20 problems daily.", "Use visual aids and diagrams for history timeline memorization."],
  9: ["Your streak of 11 days is great motivation!", "CS skills are improving — consider a personal coding project.", "Group study sessions work well for history subjects."],
  10: ["Attendance below 75% is a serious concern — please discuss with your parent.", "Catch up on missed assignments as top priority.", "Consider tutoring sessions for math and science."],
  11: ["Consistent B- performance shows good foundation.", "Push for A- with focused exam prep strategies.", "Your CS assignments are particularly strong — keep building."],
  12: ["Attendance at 58% requires immediate attention.", "Connect with counselor to address barriers to attendance.", "Start with completing all current pending assignments."],
};
