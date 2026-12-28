"use client";
import { translate, type LanguageCode } from "../lib/i18n";
import { useMemo, useState } from "react";
import { Users, Clock3, BookOpen, Printer, RotateCcw, Lightbulb, CheckCircle2 } from "lucide-react";

const gradeOptions = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"];
type Stage = { title: string; minutes: number; teacher: string; independent: string; outcome: string };

export default function MultigradeAssistant({ uiLanguage = "en" }: { uiLanguage?: LanguageCode }) {
  const t = (key: string) => translate(uiLanguage, key);
  const [grades, setGrades] = useState<string[]>(["Grade 1", "Grade 2", "Grade 3"]);
  const [subject, setSubject] = useState("General Science");
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("40");
  const [language, setLanguage] = useState("English");
  const [classSizes, setClassSizes] = useState("About 20 learners per grade");
  const [generated, setGenerated] = useState(false);

  const stages = useMemo<Stage[]>(() => {
    if (!generated || grades.length < 2) return [];
    const total = Number(duration) || 40;
    const available = total - 10;
    const base = Math.floor(available / grades.length);
    const remainder = available % grades.length;
    const rotations = grades.map((grade, index) => ({
      title: "Teacher focus: " + grade,
      minutes: base + (index < remainder ? 1 : 0),
      teacher: "Work directly with " + grade + ": model the task, ask questions, and check understanding.",
      independent: grades.filter((item) => item !== grade).join(" + ") + " complete the prepared task independently or in pairs, using written steps and a clear finish point.",
      outcome: grade + " learners complete a short task that demonstrates the lesson objective."
    }));
    return [
      { title: "Shared opening", minutes: 5, teacher: "Introduce the shared theme with a familiar example, object, picture, or short story. Explain the learning goal.", independent: "All learners listen, discuss, and respond to one warm-up question.", outcome: "Learners understand the shared topic and classroom routine." },
      ...rotations,
      { title: "Shared review and exit check", minutes: 5, teacher: "Invite one response from each grade. Ask a quick exit question and note who may need follow-up support.", independent: "Each group shares one idea or shows one completed answer.", outcome: "Teacher gathers a quick understanding check from every grade." }
    ];
  }, [generated, grades, duration]);
  const totalMinutes = stages.reduce((sum, stage) => sum + stage.minutes, 0);

  const toggleGrade = (grade: string) => {
    setGenerated(false);
    setGrades((current) => current.includes(grade) ? current.filter((item) => item !== grade) : [...current, grade].sort((a, b) => gradeOptions.indexOf(a) - gradeOptions.indexOf(b)));
  };
  const generate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (topic.trim() && grades.length >= 2 && Number(duration) >= 20) setGenerated(true);
  };

  return (
    <section className="overflow-hidden rounded-[26px] border border-[#e8ece7] bg-white shadow-sm">
      <div className="border-b border-[#edf0ec] bg-[#f8faf7] px-5 py-6 md:px-7">
        <div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2eef8] text-[#8066a7]"><Users size={24}/></div><div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">VATT AI · Classroom planning</div><h1 className="mt-1 text-xl font-extrabold text-ink md:text-2xl">{t("Multigrade Teaching Assistant")}</h1><p className="mt-1 text-xs text-gray-500">{t("Plan one classroom where learners from different grades learn together.")}</p></div></div>
      </div>
      <div className="grid gap-0 lg:grid-cols-[340px_1fr]">
        <form onSubmit={generate} className="space-y-5 border-b border-[#edf0ec] p-5 md:p-6 lg:border-b-0 lg:border-r">
          <div><label className="mb-2 block text-xs font-bold text-ink">{t("Select grades in your classroom")}</label><p className="mb-3 text-[10px] leading-5 text-gray-400">{t("Choose at least two grades to create a rotation.")}</p>
            <div className="grid grid-cols-2 gap-2">{gradeOptions.map((grade) => <label key={grade} className={["flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition", grades.includes(grade) ? "border-[#b8d1bf] bg-[#f0f7f1] text-forest" : "border-[#e8ece7] text-gray-500 hover:bg-gray-50"].join(" ")}><input type="checkbox" checked={grades.includes(grade)} onChange={() => toggleGrade(grade)} className="h-3.5 w-3.5 accent-[#174b3a]"/>{grade}</label>)}</div>
            {grades.length < 2 && <p className="mt-2 text-[10px] font-semibold text-red-600">Select at least two grades.</p>}
          </div>
          <div><label htmlFor="mg-subject" className="mb-2 block text-xs font-bold text-ink">{t("Subject")}</label><select id="mg-subject" value={subject} onChange={(e) => { setSubject(e.target.value); setGenerated(false); }} className="w-full rounded-xl border border-[#dfe7df] bg-white px-3 py-3 text-xs text-ink outline-none focus:border-forest"><option>General Science</option><option>Mathematics</option><option>English</option><option>Urdu</option><option>Social Studies</option><option>Islamiyat</option><option>Environmental Studies</option></select></div>
          <div><label htmlFor="mg-topic" className="mb-2 block text-xs font-bold text-ink">{t("Shared topic or theme")}</label><input id="mg-topic" value={topic} onChange={(e) => { setTopic(e.target.value); setGenerated(false); }} required placeholder="e.g. Plants and their uses" className="w-full rounded-xl border border-[#dfe7df] px-3 py-3 text-xs text-ink outline-none placeholder:text-gray-400 focus:border-forest"/></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label htmlFor="mg-duration" className="mb-2 block text-xs font-bold text-ink">{t("Lesson length")}</label><select id="mg-duration" value={duration} onChange={(e) => { setDuration(e.target.value); setGenerated(false); }} className="w-full rounded-xl border border-[#dfe7df] bg-white px-3 py-3 text-xs text-ink outline-none focus:border-forest"><option value="30">30 minutes</option><option value="35">35 minutes</option><option value="40">40 minutes</option><option value="45">45 minutes</option><option value="50">50 minutes</option><option value="60">60 minutes</option></select></div>
            <div><label htmlFor="mg-language" className="mb-2 block text-xs font-bold text-ink">{t("Language label")}</label><select id="mg-language" value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full rounded-xl border border-[#dfe7df] bg-white px-3 py-3 text-xs text-ink outline-none focus:border-forest"><option>English</option><option>Urdu</option><option>Balochi</option><option>Brahui</option><option>Pashto</option></select></div>
          </div>
          <div><label htmlFor="mg-size" className="mb-2 block text-xs font-bold text-ink">{t("Class size (optional)")}</label><input id="mg-size" value={classSizes} onChange={(e) => setClassSizes(e.target.value)} className="w-full rounded-xl border border-[#dfe7df] px-3 py-3 text-xs text-ink outline-none focus:border-forest"/></div>
          <button type="submit" disabled={grades.length < 2 || !topic.trim()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3.5 text-xs font-extrabold text-white transition hover:bg-[#103b2d] disabled:cursor-not-allowed disabled:opacity-40"><BookOpen size={16}/> Generate teaching rotation</button>
          <p className="text-[10px] leading-5 text-gray-400">Language selection is a planning label only; this prototype does not automatically translate the plan.</p>
        </form>
        <div className="min-w-0 p-5 md:p-7">
          {!generated ? <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dce5dc] bg-[#fbfcfa] px-6 text-center"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2eef8] text-[#8066a7]"><Users size={27}/></div><h2 className="mt-4 text-lg font-extrabold text-ink">{t("Your classroom rotation will appear here")}</h2><p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">Choose two or more grades, enter a shared topic, and generate a practical schedule that gives each grade focused teacher time.</p><div className="mt-5 flex flex-wrap justify-center gap-2">{grades.map((grade) => <span key={grade} className="rounded-full bg-[#f0f7f1] px-3 py-1.5 text-[10px] font-bold text-forest">{grade}</span>)}</div></div> :
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-forest">{t("Your teaching plan")}</div><h2 className="mt-1 text-xl font-extrabold text-ink">{topic}</h2><p className="mt-1 text-[11px] text-gray-500">{subject} · {grades.join(", ")} · {language} · {classSizes}</p></div><div className="flex gap-2 print:hidden"><button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-[#dfe7df] px-3 py-2 text-[11px] font-bold text-forest hover:bg-[#f5f8f4]"><Printer size={14}/> Print</button><button onClick={() => setGenerated(false)} className="inline-flex items-center gap-2 rounded-xl border border-[#dfe7df] px-3 py-2 text-[11px] font-bold text-gray-500 hover:bg-gray-50"><RotateCcw size={14}/> Edit</button></div></div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3"><div className="rounded-xl bg-[#f0f7f1] p-3"><div className="text-[10px] font-semibold text-gray-500">Total duration</div><div className="mt-1 text-xl font-extrabold text-forest">{totalMinutes} min</div></div><div className="rounded-xl bg-[#f7f4eb] p-3"><div className="text-[10px] font-semibold text-gray-500">Grade groups</div><div className="mt-1 text-xl font-extrabold text-[#9a742d]">{grades.length}</div></div><div className="col-span-2 rounded-xl bg-[#f4f1f8] p-3 sm:col-span-1"><div className="text-[10px] font-semibold text-gray-500">Teacher focus time</div><div className="mt-1 text-xl font-extrabold text-[#8066a7]">{totalMinutes - 10} min</div></div></div>
            <div className="mt-6 space-y-3">{stages.map((stage, index) => <article key={stage.title} className="overflow-hidden rounded-xl border border-[#e8ece7]"><div className="flex flex-wrap items-center justify-between gap-2 bg-[#f8faf7] px-4 py-3"><div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-[10px] font-extrabold text-forest">{index + 1}</span><h3 className="text-xs font-extrabold text-ink">{stage.title}</h3></div><span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-forest"><Clock3 size={12}/>{stage.minutes} min</span></div><div className="grid gap-3 p-4 md:grid-cols-2"><div><div className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">Teacher-led / group focus</div><p className="text-[11px] leading-5 text-gray-600">{stage.teacher}</p></div><div><div className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#9a742d]">Other learners</div><p className="text-[11px] leading-5 text-gray-600">{stage.independent}</p></div><div className="flex items-start gap-2 rounded-lg bg-[#fbfcfa] p-2.5 md:col-span-2"><CheckCircle2 size={14} className="mt-0.5 shrink-0 text-forest"/><p className="text-[10px] leading-5 text-gray-500"><span className="font-bold text-ink">Expected check: </span>{stage.outcome}</p></div></div></article>)}</div>
            <div className="mt-5 rounded-xl border border-[#e8ece7] bg-[#fbfcfa] p-4"><div className="flex items-center gap-2 text-xs font-extrabold text-ink"><Lightbulb size={15} className="text-[#a47728]"/> Preparation tips</div><ul className="mt-2 list-disc space-y-1 pl-4 text-[10px] leading-5 text-gray-500"><li>Prepare a separate, clearly labelled task for every grade before the lesson.</li><li>Keep independent tasks familiar enough for learners to begin without you.</li><li>Use a visible signal to show when groups should change activities.</li><li>Prepare extension work for early finishers and support prompts for learners who need help.</li></ul></div>
          </div>}
        </div>
      </div>
      <div className="border-t border-[#edf0ec] bg-[#fffaf0] px-5 py-3 text-[10px] leading-5 text-[#8b6a2d]">Prototype disclosure: this schedule is created by local template logic, not a live AI model or approved curriculum database. Adapt activities to the actual learning outcomes, textbook, class size, and learners’ needs.</div>
    </section>
  );
}
