"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, CheckCircle2, Clock3, GraduationCap, PlayCircle, RotateCcw, Target } from "lucide-react";

type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  description: string;
  outcomes: string[];
  modules: string[];
};

const courses: Course[] = [
  {
    id: "effective-teaching",
    title: "Effective Teaching Strategies",
    category: "Professional development",
    level: "All teachers",
    duration: "6 learning modules",
    description: "Explore practical approaches for planning lessons, engaging learners, checking understanding and reflecting on classroom practice.",
    outcomes: ["Write clear, learner-focused objectives", "Use active learning and inclusive participation", "Check understanding and adapt instruction"],
    modules: ["Understanding how children learn", "Writing clear learning objectives", "Active learning strategies", "Questioning and classroom discussion", "Assessment for learning", "Reflection and next steps"]
  },
  {
    id: "multigrade",
    title: "Teaching in Multigrade Classrooms",
    category: "Classroom practice",
    level: "Primary teachers",
    duration: "5 learning modules",
    description: "Plan shared themes, differentiated tasks and teacher rotations for classrooms where learners from multiple grades learn together.",
    outcomes: ["Organise grade groups and learning stations", "Balance teacher-led and independent work", "Use peer support safely and purposefully"],
    modules: ["Understanding multigrade classrooms", "Planning a shared theme", "Differentiating grade-level tasks", "Teacher rotation and independent work", "Reviewing learning across grades"]
  },
  {
    id: "assessment",
    title: "Assessment for Learning",
    category: "Student assessment",
    level: "All teachers",
    duration: "4 learning modules",
    description: "Use simple formative assessment techniques to notice learner progress and decide what to teach next.",
    outcomes: ["Choose quick checks for understanding", "Give useful feedback", "Use evidence to plan next steps"],
    modules: ["Purpose of formative assessment", "Questioning and observation", "Feedback that moves learning forward", "Using assessment evidence"]
  }
];

const storageKey = "vatt-ai-training-progress";

export default function TrainingDashboard() {
  const [selectedId, setSelectedId] = useState(courses[0].id);
  const [completedByCourse, setCompletedByCourse] = useState<Record<string, number[]>>({
    "effective-teaching": [0, 1, 2, 3]
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) setCompletedByCourse(JSON.parse(saved) as Record<string, number[]>);
    } catch {
      // Keep the in-memory sample progress if browser storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(completedByCourse));
      } catch {
        // Progress remains available for this session if storage is unavailable.
      }
    }
  }, [completedByCourse, ready]);

  const selectedCourse = courses.find((course) => course.id === selectedId) ?? courses[0];
  const completed = completedByCourse[selectedCourse.id] ?? [];
  const progress = useMemo(
    () => Math.round((completed.length / selectedCourse.modules.length) * 100),
    [completed.length, selectedCourse.modules.length]
  );
  const totalCompleted = courses.reduce((total, course) => {
    const count = completedByCourse[course.id]?.length ?? 0;
    return total + Math.min(count, course.modules.length);
  }, 0);

  const toggleModule = (index: number) => {
    setCompletedByCourse((current) => {
      const existing = current[selectedCourse.id] ?? [];
      const next = existing.includes(index)
        ? existing.filter((item) => item !== index)
        : [...existing, index].sort((a, b) => a - b);
      return { ...current, [selectedCourse.id]: next };
    });
  };

  const resetProgress = () => {
    setCompletedByCourse((current) => ({ ...current, [selectedCourse.id]: [] }));
  };

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><GraduationCap size={14}/> Teacher professional learning</div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">My VATT Training</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Explore sample professional-learning courses, work through modules and keep track of your learning progress.</p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/10"/>
        <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-white/10"/>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><BookOpen size={16} className="text-forest"/> Sample courses</div><div className="mt-3 text-2xl font-extrabold text-ink">{courses.length}</div><p className="mt-1 text-[10px] text-gray-400">Illustrative course catalogue</p></div>
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><CheckCircle2 size={16} className="text-forest"/> Modules completed</div><div className="mt-3 text-2xl font-extrabold text-ink">{totalCompleted}</div><p className="mt-1 text-[10px] text-gray-400">Saved in this browser</p></div>
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><Target size={16} className="text-forest"/> Current course</div><div className="mt-3 truncate text-base font-extrabold text-ink">{selectedCourse.title}</div><p className="mt-1 text-[10px] text-gray-400">{progress}% of its modules marked complete</p></div>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[0.85fr_1.4fr]">
        <aside className="rounded-2xl border border-[#e9ede8] bg-white p-5">
          <div className="mb-4 flex items-center justify-between"><div><h2 className="text-base font-extrabold text-ink">Course catalogue</h2><p className="mt-1 text-[10px] text-gray-400">Choose a sample course</p></div><span className="rounded-lg bg-[#f2f5f1] px-2 py-1 text-[9px] font-bold text-gray-500">DEMO</span></div>
          <div className="space-y-3">
            {courses.map((course) => {
              const count = completedByCourse[course.id]?.length ?? 0;
              const percent = Math.round((count / course.modules.length) * 100);
              const active = selectedId === course.id;
              return <button key={course.id} onClick={() => setSelectedId(course.id)} className={`w-full rounded-xl border p-4 text-left transition ${active ? "border-[#9ab9a2] bg-[#f3f8f3]" : "border-[#edf0ec] bg-white hover:border-[#c9d8cb] hover:bg-[#fafcf9]"}`}>
                <div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="text-[9px] font-bold uppercase tracking-[0.12em] text-forest">{course.category}</div><h3 className="mt-1 text-sm font-extrabold leading-5 text-ink">{course.title}</h3></div>{active && <CheckCircle2 size={17} className="shrink-0 text-forest"/>}</div>
                <div className="mt-3 flex items-center gap-3 text-[10px] text-gray-400"><span>{course.level}</span><span>·</span><span>{course.duration}</span></div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e8eee7]"><div className="h-full rounded-full bg-forest transition-all" style={{ width: `${percent}%` }}/></div>
                <div className="mt-1.5 text-right text-[9px] font-semibold text-gray-400">{percent}% complete</div>
              </button>;
            })}
          </div>
        </aside>

        <article className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><div className="text-[10px] font-bold uppercase tracking-[0.14em] text-forest">{selectedCourse.category}</div><h2 className="mt-2 text-xl font-extrabold tracking-tight text-ink">{selectedCourse.title}</h2><div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-gray-400"><span className="flex items-center gap-1"><GraduationCap size={13}/>{selectedCourse.level}</span><span className="flex items-center gap-1"><Clock3 size={13}/>{selectedCourse.duration}</span></div></div>
            <span className="rounded-lg border border-[#e8ece7] bg-[#fafbf9] px-2.5 py-1.5 text-[9px] font-bold text-gray-500">Sample course</span>
          </div>
          <p className="mt-5 text-sm leading-6 text-gray-600">{selectedCourse.description}</p>
          <div className="mt-6 rounded-xl bg-[#f7f9f6] p-4">
            <div className="flex items-center justify-between gap-3"><div className="text-xs font-extrabold text-ink">Your course progress</div><div className="text-sm font-extrabold text-forest">{progress}%</div></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e4eae3]"><div className="h-full rounded-full bg-forest transition-all" style={{ width: `${progress}%` }}/></div>
            <div className="mt-2 text-[10px] text-gray-400">{completed.length} of {selectedCourse.modules.length} modules marked complete</div>
          </div>
          <div className="mt-6"><h3 className="text-xs font-extrabold text-ink">Learning objectives</h3><ul className="mt-3 grid gap-2 sm:grid-cols-2">{selectedCourse.outcomes.map((outcome) => <li key={outcome} className="flex gap-2 text-[11px] leading-5 text-gray-600"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-forest"/>{outcome}</li>)}</ul></div>
          <div className="mt-7"><div className="mb-3 flex items-center justify-between gap-3"><h3 className="text-xs font-extrabold text-ink">Course modules</h3><button onClick={resetProgress} className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-400 hover:text-forest"><RotateCcw size={12}/> Reset progress</button></div>
            <div className="space-y-2">{selectedCourse.modules.map((module, index) => {
              const isDone = completed.includes(index);
              return <label key={module} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#edf0ec] p-3 transition hover:bg-[#fafcf9]">
                <input type="checkbox" checked={isDone} onChange={() => toggleModule(index)} className="h-4 w-4 shrink-0 accent-[#174b3a]"/>
                <span className={`min-w-0 flex-1 text-xs font-semibold ${isDone ? "text-gray-400 line-through" : "text-gray-700"}`}>Module {index + 1}: {module}</span>
                {isDone ? <CheckCircle2 size={16} className="text-forest"/> : <PlayCircle size={16} className="text-gray-300"/>}
              </label>;
            })}</div>
          </div>
          <div className="mt-6 rounded-xl border border-[#f0e6cb] bg-[#fffaf0] p-4 text-[10px] leading-5 text-[#8b6a2d]">Demo notice: These course titles, descriptions and modules are illustrative examples, not verified VATT course materials. Completion is stored only in this browser. No VATT LMS, teacher account, certificate service or official course database is connected.</div>
        </article>
      </div>
    </section>
  );
}
