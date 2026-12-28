"use client";
import { translate, type LanguageCode } from "../lib/i18n";

import { useState } from "react";
import { ClipboardList, Download, FileQuestion, Printer, RefreshCw, Sparkles } from "lucide-react";

type Question = { id: number; kind: string; prompt: string; answer: string };
const kinds = ["Multiple choice", "Short answer", "True / false", "Application"];

export default function WorksheetGenerator({ uiLanguage = "en" }: { uiLanguage?: LanguageCode }) {
  const t = (key: string) => translate(uiLanguage, key);
  const [grade, setGrade] = useState("Grade 5");
  const [subject, setSubject] = useState("General Science");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [count, setCount] = useState("8");
  const [difficulty, setDifficulty] = useState("Mixed");
  const [includeKey, setIncludeKey] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const generate = () => {
    if (!topic.trim()) { setError("Please enter a topic before generating the worksheet."); return; }
    setError("");
    const total = Number(count);
    const generated = Array.from({ length: total }, (_, index) => {
      const kind = kinds[index % kinds.length];
      const topicName = topic.trim();
      const prompts: Record<string, string> = {
        "Multiple choice": "Which statement best explains an important idea about " + topicName + "?\nA. [Write the correct explanation]\nB. [Write a plausible misconception]\nC. [Write another distractor]\nD. [Write another distractor]",
        "Short answer": "In your own words, explain " + topicName + " and give one relevant example.",
        "True / false": "Write a statement about " + topicName + " that students can evaluate as true or false. [Teacher: add a precise, textbook-aligned statement.]",
        "Application": "Describe one real-life situation where knowledge of " + topicName + " could be useful. Explain your answer."
      };
      return {
        id: index + 1,
        kind,
        prompt: prompts[kind],
        answer: kind === "Multiple choice" ? "Teacher to identify the correct option after completing the choices." : kind === "True / false" ? "Teacher to confirm the statement and correct response." : "Look for an accurate explanation linked to " + topicName + ". Accept appropriate answers in the learner's own words."
      };
    });
    setTitle(subject + " Worksheet: " + topicName);
    setQuestions(generated);
  };

  const updateQuestion = (id: number, field: "prompt" | "answer", value: string) => {
    setQuestions((current) => current.map((q) => q.id === id ? { ...q, [field]: value } : q));
  };

  const downloadText = () => {
    const content = [title, grade + " | " + subject + " | " + language, "", ...questions.flatMap((q) => ["Q" + q.id + " (" + q.kind + ")", q.prompt, ...(includeKey ? ["Suggested answer / marking guidance: " + q.answer] : []), ""])].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vatt-ai-worksheet.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[26px] bg-forest px-6 py-7 text-white md:px-8">
        <div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><ClipboardList size={22}/></div><div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d8eadc]">VATT AI · Assessment tool</div><h1 className="mt-1 text-2xl font-extrabold">{t("Worksheet & Quiz Generator")}</h1></div></div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">{t("Create an editable practice worksheet with a balanced mix of question types. Review every question and complete the answer guidance before sharing it with learners.")}</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-base font-extrabold text-ink">{t("Worksheet details")}</h2><p className="mb-5 mt-1 text-xs text-gray-500">{t("Set the class and learning topic.")}</p>
          <form onSubmit={(e) => { e.preventDefault(); generate(); }} className="space-y-4">
            <label className="block text-xs font-bold text-gray-600">{t("Grade")}<select value={grade} onChange={(e) => setGrade(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-forest">{["Pre-primary","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10"].map((v) => <option key={v}>{v}</option>)}</select></label>
            <label className="block text-xs font-bold text-gray-600">{t("Subject")}<select value={subject} onChange={(e) => setSubject(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-forest">{["General Science","Mathematics","English","Urdu","Balochi","Brahui","Pashto","Social Studies","Islamiyat","Computer Studies"].map((v) => <option key={v}>{v}</option>)}</select></label>
            <label className="block text-xs font-bold text-gray-600">{t("Topic")}<input value={topic} onChange={(e) => { setTopic(e.target.value); setError(""); }} placeholder="e.g. Fractions" className="mt-2 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-ink outline-none placeholder:text-gray-400 focus:border-forest"/></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-bold text-gray-600">{t("Language")}<select value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-forest">{["English","Urdu","Balochi","Brahui","Pashto"].map((v) => <option key={v}>{v}</option>)}</select></label>
              <label className="block text-xs font-bold text-gray-600">{t("Number of questions")}<select value={count} onChange={(e) => setCount(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-forest">{["4","8","12","16"].map((v) => <option key={v}>{v}</option>)}</select></label>
            </div>
            <label className="block text-xs font-bold text-gray-600">{t("Difficulty")}<select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-forest"><option>Mixed</option><option>Basic</option><option>Intermediate</option><option>Challenge</option></select></label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-gray-600"><input type="checkbox" checked={includeKey} onChange={(e) => setIncludeKey(e.target.checked)} className="h-4 w-4 accent-[#174b3a]"/> Include answer / marking guidance in print and text export</label>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{error}</p>}
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#103b2d]"><Sparkles size={17}/> Generate worksheet</button>
            <p className="text-[10px] leading-5 text-gray-400">Prototype generator: questions are editable templates, not AI-generated curriculum questions. Language and difficulty are worksheet labels only at this stage.</p>
          </form>
        </div>
        <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-forest">{t("Editable worksheet")}</div><h2 className="mt-1 text-base font-extrabold text-ink">{t("Question paper")}</h2></div><div className="flex gap-2"><button type="button" disabled={!questions.length} onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-40"><Printer size={14}/> Print</button><button type="button" disabled={!questions.length} onClick={downloadText} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-40"><Download size={14}/> Text</button><button type="button" disabled={!questions.length} onClick={() => setQuestions([])} aria-label="Clear worksheet" className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50 disabled:opacity-40"><RefreshCw size={14}/></button></div></div>
          {!questions.length ? <div className="flex min-h-[420px] flex-col items-center justify-center px-5 text-center"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf5ee] text-forest"><FileQuestion size={29}/></div><h3 className="mt-5 text-sm font-extrabold text-ink">{t("Your questions will appear here")}</h3><p className="mt-2 max-w-sm text-xs leading-6 text-gray-500">Choose the grade, subject and topic, then generate a worksheet. Edit the questions and marking guidance before printing.</p></div> : <div id="worksheet-print" className="space-y-4 pt-4">
            <div className="rounded-xl bg-[#f5f8f4] p-4"><input aria-label="Worksheet title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-transparent text-lg font-extrabold text-ink outline-none"/><p className="mt-1 text-[10px] text-gray-500">{grade} · {subject} · {language} · {difficulty} difficulty</p></div>
            {questions.map((q) => <article key={q.id} className="rounded-xl border border-[#edf0ec] p-3"><div className="mb-2 flex items-center justify-between gap-2"><span className="text-xs font-extrabold text-ink">Question {q.id}</span><span className="rounded-md bg-[#f2f5f1] px-2 py-1 text-[9px] font-bold text-gray-500">{q.kind}</span></div><textarea aria-label={"Question " + q.id} value={q.prompt} onChange={(e) => updateQuestion(q.id,"prompt",e.target.value)} rows={4} className="w-full resize-y rounded-lg bg-[#fbfcfa] px-3 py-2.5 text-xs leading-6 text-gray-700 outline-none focus:ring-1 focus:ring-[#b8d1bf]"/>{includeKey && <label className="mt-3 block text-[10px] font-bold text-forest">Answer / marking guidance<textarea aria-label={"Answer guidance " + q.id} value={q.answer} onChange={(e) => updateQuestion(q.id,"answer",e.target.value)} rows={2} className="mt-1 w-full resize-y rounded-lg border border-[#edf0ec] bg-white px-3 py-2 text-xs font-normal leading-5 text-gray-600 outline-none focus:border-forest"/></label>}</article>)}
          </div>}
        </div>
      </div>
      <div className="rounded-xl border border-[#f0e5c9] bg-[#fffaf0] px-4 py-3 text-[10px] leading-5 text-[#85672f]">Teacher review required: replace bracketed prompts and verify every question, answer, reading level and translation against the approved textbook and curriculum. Do not distribute template placeholders as a finished assessment.</div>
    </section>
  );
}
