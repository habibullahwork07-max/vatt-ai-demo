"use client";

import { useEffect, useMemo, useState } from "react";
import { Bookmark, BookOpen, Check, ChevronDown, FileText, Filter, GraduationCap, Search, Users } from "lucide-react";

type Resource = {
  id: string;
  title: string;
  type: "Teaching guide" | "Activity" | "Assessment" | "Planning tool";
  subject: string;
  grades: string;
  duration: string;
  description: string;
  steps: string[];
  tags: string[];
};

const resources: Resource[] = [
  { id: "active-learning", title: "Active Learning: A Practical Starter Guide", type: "Teaching guide", subject: "General", grades: "Grades 1–8", duration: "15 min read", description: "A short, practical introduction to making learners active participants through discussion, pair work, demonstrations and reflection.", steps: ["Start with one clear learning objective.", "Ask a question connected to learners’ everyday experiences.", "Give pairs a short task with a visible outcome.", "Invite several learners to explain their thinking.", "Close with a quick check for understanding."], tags: ["Participation", "Learner-centred", "Classroom practice"] },
  { id: "think-pair-share", title: "Think–Pair–Share Classroom Activity", type: "Activity", subject: "General", grades: "Grades 2–8", duration: "10–15 min", description: "A flexible discussion routine that gives every learner time to think before speaking with a partner and sharing with the class.", steps: ["Pose one focused question.", "Allow quiet thinking time.", "Ask learners to discuss their ideas in pairs.", "Invite pairs to share one response.", "Summarise key ideas and correct misunderstandings."], tags: ["Discussion", "Group work", "Engagement"] },
  { id: "exit-ticket", title: "Exit Ticket: Quick Understanding Check", type: "Assessment", subject: "General", grades: "Grades 1–8", duration: "5 min", description: "Use a short end-of-lesson prompt to identify what learners understood and what may need to be revisited.", steps: ["Write one question linked to the lesson objective.", "Ask each learner to answer independently.", "Collect responses before learners leave.", "Group responses into understood, developing and needs support.", "Use the pattern to plan the next lesson."], tags: ["Formative assessment", "Feedback", "Reflection"] },
  { id: "multigrade-rotation", title: "Multigrade Teacher Rotation Planner", type: "Planning tool", subject: "General", grades: "Multigrade", duration: "10 min planning", description: "A planning framework for alternating teacher-led instruction with purposeful independent work across grade groups.", steps: ["Choose one shared theme or topic.", "Write a separate learning outcome for each grade.", "Prepare a short teacher-led task for one group at a time.", "Give other groups clear independent tasks and a finish point.", "Bring all groups together for a shared review."], tags: ["Multigrade", "Differentiation", "Time management"] },
  { id: "reading-fluency", title: "Paired Reading Practice", type: "Activity", subject: "English", grades: "Grades 1–5", duration: "10–15 min", description: "A supportive paired-reading routine to build confidence, accuracy and meaning-making. Adapt the text to the language and reading level of learners.", steps: ["Choose a short, level-appropriate text.", "Model fluent reading of a few lines.", "Pair learners and explain turn-taking.", "Ask partners to reread and discuss one idea.", "Invite a few learners to share what the text means."], tags: ["Literacy", "Reading", "Peer learning"] },
  { id: "maths-number-talk", title: "Number Talk: Explain Your Thinking", type: "Activity", subject: "Mathematics", grades: "Grades 2–6", duration: "8–12 min", description: "A short mental-maths discussion that helps learners explain different strategies and listen to one another.", steps: ["Present one age-appropriate number problem.", "Give learners quiet thinking time.", "Ask for more than one strategy.", "Record strategies using words, drawings or symbols.", "Discuss why each strategy works."], tags: ["Numeracy", "Reasoning", "Discussion"] },
  { id: "lesson-reflection", title: "After-Lesson Reflection Template", type: "Planning tool", subject: "General", grades: "All grades", duration: "5 min", description: "A simple reflection structure to help teachers use classroom evidence to improve the next lesson.", steps: ["Which learning objective did most learners achieve?", "What evidence shows this?", "Which learners need additional support?", "Which activity worked best, and why?", "What one change will you make next time?"], tags: ["Teacher reflection", "Planning", "Continuous improvement"] },
  { id: "science-observation", title: "Observation-Based Science Activity", type: "Activity", subject: "Science", grades: "Grades 3–8", duration: "15–20 min", description: "Guide learners to observe a familiar object or natural phenomenon, record what they notice and ask evidence-based questions.", steps: ["Select a safe, locally available object or phenomenon.", "Ask learners to observe carefully without handling unsafe materials.", "Record observations as words or drawings.", "Ask learners to separate observations from guesses.", "Discuss questions that could be investigated further."], tags: ["Science", "Observation", "Inquiry"] }
];

const categories = ["All resources", "Teaching guide", "Activity", "Assessment", "Planning tool"];
const subjects = ["All subjects", "General", "English", "Mathematics", "Science"];
const savedKey = "vatt-ai-resource-bookmarks";

export default function ResourceLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All resources");
  const [subject, setSubject] = useState("All subjects");
  const [savedOnly, setSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(savedKey);
      if (stored) setBookmarks(JSON.parse(stored) as string[]);
    } catch {
      // Keep an empty bookmark list if storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        window.localStorage.setItem(savedKey, JSON.stringify(bookmarks));
      } catch {
        // Bookmarks remain available for the current session.
      }
    }
  }, [bookmarks, ready]);

  const filtered = useMemo(() => resources.filter((resource) => {
    const searchable = [resource.title, resource.description, resource.subject, resource.type, ...resource.tags].join(" ").toLowerCase();
    return searchable.includes(query.toLowerCase())
      && (category === "All resources" || resource.type === category)
      && (subject === "All subjects" || resource.subject === subject)
      && (!savedOnly || bookmarks.includes(resource.id));
  }), [query, category, subject, savedOnly, bookmarks]);

  const selected = resources.find((resource) => resource.id === selectedId);
  const toggleBookmark = (id: string) => setBookmarks((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><BookOpen size={14}/> Practical teaching resources</div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">Smart Teaching Resource Library</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Find classroom activities, teaching guides, assessment ideas and planning tools. Save useful resources to return to them later.</p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/10"/>
        <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-white/10"/>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><FileText size={16} className="text-forest"/> Sample resources</div><div className="mt-3 text-2xl font-extrabold text-ink">{resources.length}</div><p className="mt-1 text-[10px] text-gray-400">Starter collection for the demo</p></div>
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><Bookmark size={16} className="text-forest"/> Saved resources</div><div className="mt-3 text-2xl font-extrabold text-ink">{bookmarks.length}</div><p className="mt-1 text-[10px] text-gray-400">Stored in this browser</p></div>
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5"><div className="flex items-center gap-2 text-xs font-semibold text-gray-500"><GraduationCap size={16} className="text-forest"/> Resource types</div><div className="mt-3 text-2xl font-extrabold text-ink">4</div><p className="mt-1 text-[10px] text-gray-400">Guides, activities, assessment and planning</p></div>
      </div>

      <div className="rounded-2xl border border-[#e9ede8] bg-white p-4 md:p-5">
        <div className="grid gap-3 lg:grid-cols-[1fr_190px_190px_auto]">
          <label className="flex items-center gap-2 rounded-xl border border-[#e3e9e2] px-3 py-2.5"><Search size={16} className="shrink-0 text-gray-400"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources, topics or tags..." className="min-w-0 flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-gray-400"/></label>
          <label className="flex items-center gap-2 rounded-xl border border-[#e3e9e2] px-3 py-2.5"><Filter size={15} className="text-gray-400"/><select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full bg-transparent text-xs text-ink outline-none">{categories.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={13} className="text-gray-400"/></label>
          <label className="flex items-center gap-2 rounded-xl border border-[#e3e9e2] px-3 py-2.5"><BookOpen size={15} className="text-gray-400"/><select value={subject} onChange={(event) => setSubject(event.target.value)} className="w-full bg-transparent text-xs text-ink outline-none">{subjects.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={13} className="text-gray-400"/></label>
          <button onClick={() => setSavedOnly((value) => !value)} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${savedOnly ? "border-forest bg-mint text-forest" : "border-[#e3e9e2] text-gray-500 hover:bg-gray-50"}`}><Bookmark size={14}/>{savedOnly ? "Showing saved" : "Saved only"}</button>
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400"><span>{filtered.length} resource{filtered.length === 1 ? "" : "s"} found</span><button onClick={() => { setQuery(""); setCategory("All resources"); setSubject("All subjects"); setSavedOnly(false); }} className="font-semibold text-forest hover:underline">Clear filters</button></div>
      </div>

      {selected && (
        <article className="rounded-2xl border border-[#dce8dd] bg-white p-5 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-[10px] font-bold uppercase tracking-[0.14em] text-forest">{selected.type} · {selected.subject} · {selected.grades}</div><h2 className="mt-2 text-xl font-extrabold text-ink">{selected.title}</h2><p className="mt-2 text-xs text-gray-400">{selected.duration}</p></div><button onClick={() => setSelectedId(null)} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-50">Close</button></div>
          <p className="mt-5 text-sm leading-6 text-gray-600">{selected.description}</p>
          <h3 className="mt-6 text-xs font-extrabold text-ink">Suggested steps</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-5 text-gray-600">{selected.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <div className="mt-5 flex flex-wrap items-center gap-2">{selected.tags.map((tag) => <span key={tag} className="rounded-full bg-[#f2f5f1] px-3 py-1.5 text-[10px] font-semibold text-gray-500">{tag}</span>)}</div>
          <p className="mt-5 rounded-xl bg-[#fffaf0] p-3 text-[10px] leading-5 text-[#8b6a2d]">Adapt this idea to your learners, available materials and approved local curriculum. This sample resource has not been reviewed or endorsed as an official VATT teaching resource.</p>
        </article>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((resource) => {
          const saved = bookmarks.includes(resource.id);
          return <article key={resource.id} className="flex flex-col rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
            <div className="flex items-start justify-between gap-3"><span className="rounded-lg bg-[#f1f6f1] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.08em] text-forest">{resource.type}</span><button aria-label={saved ? "Remove bookmark" : "Save resource"} onClick={() => toggleBookmark(resource.id)} className={`rounded-lg p-2 transition ${saved ? "bg-mint text-forest" : "text-gray-400 hover:bg-gray-100 hover:text-forest"}`}><Bookmark size={17} fill={saved ? "currentColor" : "none"}/></button></div>
            <h3 className="mt-4 text-sm font-extrabold leading-5 text-ink">{resource.title}</h3>
            <p className="mt-2 flex-1 text-[11px] leading-5 text-gray-500">{resource.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-[9px] font-semibold text-gray-400"><span className="inline-flex items-center gap-1"><BookOpen size={12}/>{resource.subject}</span><span>·</span><span className="inline-flex items-center gap-1"><Users size={12}/>{resource.grades}</span></div>
            <button onClick={() => setSelectedId(resource.id)} className="mt-5 flex items-center justify-between rounded-xl border border-[#e5ebe4] px-3 py-2.5 text-xs font-bold text-forest transition hover:bg-[#f5f9f4]">View resource <span className="text-base">→</span></button>
          </article>;
        })}
      </div>
      {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-[#dfe7df] bg-white p-10 text-center"><Search size={24} className="mx-auto text-gray-300"/><h3 className="mt-3 text-sm font-extrabold text-ink">No matching resources</h3><p className="mt-1 text-xs text-gray-400">Try another search or clear your filters.</p></div>}

      <div className="rounded-xl border border-[#e8ece7] bg-[#f8faf7] p-4 text-[10px] leading-5 text-gray-500">Prototype notice: this starter library contains locally built sample resources only. It is not connected to approved Balochistan textbooks, curriculum documents, VATT training materials or a central content-management system. Official content should be added only after review and approval by the relevant education and VATT teams.</div>
    </section>
  );
}
