"use client";
import { translate, type LanguageCode } from "../lib/i18n";

import { useState } from "react";
import { BookOpen, Clock3, Printer, RefreshCw, Sparkles } from "lucide-react";

type Plan = {
  title: string;
  objectives: string;
  materials: string;
  warmUp: string;
  teaching: string;
  activity: string;
  assessment: string;
  homework: string;
};

export default function LessonPlanner({ uiLanguage = "en" }: { uiLanguage?: LanguageCode }) {
  const t = (key: string) => translate(uiLanguage, key);
  const [grade, setGrade] = useState("Grade 5");
  const [subject, setSubject] = useState("General Science");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [duration, setDuration] = useState("40 minutes");
  const [level, setLevel] = useState("Mixed ability");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [error, setError] = useState("");

  const generatePlan = () => {
    if (!topic.trim()) {
      setError("Please enter a lesson topic before generating your plan.");
      return;
    }
    setError("");
    const minutes = Number.parseInt(duration, 10) || 40;
    const warm = Math.max(3, Math.round(minutes * 0.125));
    const teach = Math.max(5, Math.round(minutes * 0.3));
    const practice = Math.max(5, Math.round(minutes * 0.35));
    const assess = Math.max(3, minutes - warm - teach - practice);
    setPlan({
      title: topic.trim() + " — " + subject + " (" + grade + ")",
      objectives: [
        "Describe the main idea of " + topic.trim() + " in their own words.",
        "Identify at least two important facts or examples related to " + topic.trim() + ".",
        "Apply the learning to a short classroom or everyday-life task."
      ].join("\n"),
      materials: ["Approved textbook and teacher guide", "Board, chalk or markers", "Locally available objects, pictures or examples", "Student notebooks and pencils"].join("\n"),
      warmUp: warm + " minutes — Welcome learners and connect " + topic.trim() + " to something familiar in their community. Ask two quick questions to find out what they already know.",
      teaching: teach + " minutes — Introduce the learning objectives. Explain " + topic.trim() + " in small steps, model one clear example, use the textbook where relevant, and pause to check understanding.",
      activity: practice + " minutes — Students work individually, in pairs or small groups on a task about " + topic.trim() + ". Provide a guided example for learners who need support and an extension question for learners ready for a challenge.",
      assessment: assess + " minutes — Ask learners to explain the key idea, answer two short questions, and complete one exit-ticket task. Note misconceptions to revisit in the next lesson.",
      homework: "Ask learners to find, draw or write one example of " + topic.trim() + " from home or their surroundings. Invite them to explain it in the next class."
    });
  };

  const updatePlan = (key: keyof Plan, value: string) => {
    setPlan((current) => current ? { ...current, [key]: value } : current);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[26px] bg-forest px-6 py-7 text-white md:px-8">
        <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><BookOpen size={22}/></div><div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d8eadc]">VATT AI · Planning tool</div><h1 className="mt-1 text-2xl font-extrabold">{t("AI Lesson Plan Generator")}</h1></div></div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">{t("Prepare a practical, time-balanced lesson outline. Complete the details below, generate a draft, then edit it for your learners and local curriculum.")}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5"><h2 className="text-base font-extrabold text-ink">{t("Lesson details")}</h2><p className="mt-1 text-xs text-gray-500">{t("Tell us what you are going to teach.")}</p></div>
          <form onSubmit={(event) => { event.preventDefault(); generatePlan(); }} className="space-y-4">
            <label className="block text-xs font-bold text-gray-600">{t("Grade")}
              <select value={grade} onChange={(e) => setGrade(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-ink outline-none focus:border-forest">{["Pre-primary","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10"].map((v) => <option key={v}>{v}</option>)}</select>
            </label>
            <label className="block text-xs font-bold text-gray-600">{t("Subject")}
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-ink outline-none focus:border-forest">{["General Science","Mathematics","English","Urdu","Balochi","Brahui","Pashto","Social Studies","Islamiyat","Computer Studies"].map((v) => <option key={v}>{v}</option>)}</select>
            </label>
            <label className="block text-xs font-bold text-gray-600">{t("Lesson topic")}
              <input value={topic} onChange={(e) => { setTopic(e.target.value); setError(""); }} placeholder="e.g. Parts of a plant" className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm font-medium text-ink outline-none placeholder:text-gray-400 focus:border-forest"/>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-bold text-gray-600">{t("Teaching language")}
                <select value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-ink outline-none focus:border-forest">{["English","Urdu","Balochi","Brahui","Pashto"].map((v) => <option key={v}>{v}</option>)}</select>
              </label>
              <label className="block text-xs font-bold text-gray-600">{t("Duration")}
                <select value={duration} onChange={(e) => setDuration(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-ink outline-none focus:border-forest">{["30 minutes","35 minutes","40 minutes","45 minutes","60 minutes"].map((v) => <option key={v}>{v}</option>)}</select>
              </label>
            </div>
            <label className="block text-xs font-bold text-gray-600">{t("Learner level")}
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-ink outline-none focus:border-forest"><option>Mixed ability</option><option>Needs additional support</option><option>At expected level</option><option>Ready for extension</option></select>
            </label>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>}
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#103b2d]"><Sparkles size={17}/> Generate lesson plan</button>
            <p className="text-[10px] leading-5 text-gray-400">Demo generator: this creates a structured sample outline using your inputs. It does not query a live AI model or approved curriculum database.</p>
          </form>
        </div>

        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-forest">{t("Your lesson draft")}</div><h2 className="mt-1 text-base font-extrabold text-ink">{t("Teaching plan")}</h2></div><div className="flex gap-2"><button type="button" disabled={!plan} onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"><Printer size={14}/> Print / PDF</button><button type="button" onClick={() => setPlan(null)} disabled={!plan} aria-label="Clear lesson plan" className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50 disabled:opacity-40"><RefreshCw size={14}/></button></div></div>
          {!plan ? <div className="flex min-h-[420px] flex-col items-center justify-center px-5 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf5ee] text-forest"><BookOpen size={29}/></div><h3 className="mt-5 text-sm font-extrabold text-ink">{t("Your lesson plan will appear here")}</h3><p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">Enter a grade, subject and topic, then select Generate lesson plan. You can edit the generated sections before printing.</p></div> : <div className="space-y-4 pt-4" id="lesson-plan-print">
            <div className="rounded-xl bg-[#f5f8f4] p-4"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-forest"><Clock3 size={13}/>{grade} · {subject} · {duration}</div><input aria-label="Lesson plan title" value={plan.title} onChange={(e) => updatePlan("title",e.target.value)} className="mt-2 w-full bg-transparent text-lg font-extrabold text-ink outline-none"/><p className="mt-1 text-[10px] text-gray-500">Teaching language: {language} · Learner level: {level}</p></div>
            <div className="space-y-3">
              <PlanSection title="Learning objectives" value={plan.objectives} onChange={(v) => updatePlan("objectives",v)} hint="Write one objective per line."/>
              <PlanSection title="Teaching and learning materials" value={plan.materials} onChange={(v) => updatePlan("materials",v)} hint="Write one resource per line."/>
              <PlanSection title="1. Warm-up and prior knowledge" value={plan.warmUp} onChange={(v) => updatePlan("warmUp",v)}/>
              <PlanSection title="2. Teacher explanation and modelling" value={plan.teaching} onChange={(v) => updatePlan("teaching",v)}/>
              <PlanSection title="3. Student activity and guided practice" value={plan.activity} onChange={(v) => updatePlan("activity",v)}/>
              <PlanSection title="4. Assessment and lesson closure" value={plan.assessment} onChange={(v) => updatePlan("assessment",v)}/>
              <PlanSection title="Home learning" value={plan.homework} onChange={(v) => updatePlan("homework",v)}/>
            </div>
          </div>}
        </div>
      </div>
      <div className="rounded-xl border border-[#f0e5c9] bg-[#fffaf0] px-4 py-3 text-[10px] leading-5 text-[#85672f]">Teacher review required: check learning objectives, subject terminology, language accuracy, timings and activities against the current Balochistan curriculum, approved textbook and school context before teaching.</div>
    </section>
  );
}

function PlanSection({ title, value, onChange, hint }: { title: string; value: string; onChange: (value: string) => void; hint?: string }) {
  return <label className="block rounded-xl border border-[#edf0ec] p-3"><span className="text-xs font-extrabold text-ink">{title}</span><textarea value={value} onChange={(e) => onChange(e.target.value)} rows={Math.max(2, Math.min(5, value.split("\n").length + 1))} className="mt-2 w-full resize-y rounded-lg bg-[#fbfcfa] px-3 py-2.5 text-xs leading-6 text-gray-700 outline-none focus:ring-1 focus:ring-[#b8d1bf]"/>{hint && <span className="mt-1 block text-[10px] text-gray-400">{hint}</span>}</label>;
}
