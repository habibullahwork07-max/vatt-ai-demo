"use client";

import { useEffect, useState } from "react";
import LessonPlanner from "../components/lesson-planner";
import WorksheetGenerator from "../components/worksheet-generator";
import MultigradeAssistant from "../components/multigrade-assistant";
import TrainingDashboard from "../components/training-dashboard";
import ResourceLibrary from "../components/resource-library";
import TextbookScanner from "../components/textbook-scanner";
import VoiceAssistant from "../components/voice-assistant";
import { languageOptions, translate, type LanguageCode } from "../lib/i18n";
import {
  Activity, ArrowUpRight, BookOpen, BookOpenCheck, Bot, CalendarDays,
  CheckCircle2, ChevronDown, ClipboardList, FileQuestion, GraduationCap,
  Headphones, Home, Languages, Library, Menu, MessageCircle, Search, ScanText,
  Settings, Sparkles, Users, X, Bell, Clock3, Plus, Download, Send, Lightbulb
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: Home },
  { label: "AI Teaching Assistant", icon: Bot },
  { label: "Lesson Planner", icon: BookOpen },
  { label: "Worksheets & Quizzes", icon: FileQuestion },
  { label: "Multigrade Teaching", icon: Users },
  { label: "Teacher Coach", icon: GraduationCap },
  { label: "Resource Library", icon: Library },
  { label: "AI Textbook Scanner", icon: ScanText },
  { label: "AI Voice Assistant", icon: Headphones },
  { label: "My VATT Training", icon: BookOpenCheck }
];

const quickTools = [
  { title: "Create a lesson plan", detail: "Build a curriculum-focused lesson in minutes.", icon: BookOpen, tone: "green" },
  { title: "Generate a worksheet", detail: "Create questions for your class and grade.", icon: ClipboardList, tone: "gold" },
  { title: "Ask the AI assistant", detail: "Get teaching ideas and clear explanations.", icon: MessageCircle, tone: "blue" },
  { title: "Plan a multigrade lesson", detail: "Teach more than one grade with confidence.", icon: Users, tone: "purple" }
];

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [languageReady, setLanguageReady] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("vatt-ai-language");
    if (saved && languageOptions.some((option) => option.code === saved)) setLanguage(saved as LanguageCode);
    setLanguageReady(true);
  }, []);
  useEffect(() => {
    if (languageReady) window.localStorage.setItem("vatt-ai-language", language);
  }, [language, languageReady]);
  const t = (key: string) => translate(language, key);
  const direction = language === "en" ? "ltr" : "rtl";
  const [notice, setNotice] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: "teacher" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Assalam-o-Alaikum! I’m your VATT AI teaching companion. Ask me about lesson delivery, classroom activities, student engagement, or a difficult topic. I can help you think through practical ideas for your classroom.\n\nWhat would you like help with today?" }
  ]);

  const sendChatMessage = (message?: string) => {
    const question = (message ?? chatInput).trim();
    if (!question) return;
    const lower = question.toLowerCase();
    let answer = "Thank you for sharing your question. Here is a practical way to approach it:\n\n1. **Start with the learning goal:** decide what students should know or be able to do by the end of the lesson.\n2. **Connect to their experience:** begin with a familiar example from daily life in the community.\n3. **Make learning active:** use pair work, a short demonstration, drawing, discussion, or locally available materials.\n4. **Check understanding:** ask students to explain the idea in their own words or complete a short exit question.\n5. **Adapt your next step:** give additional guidance to students who need support and an extension task to students who are ready.\n\n**Teacher tip:** Keep instructions short, demonstrate the task, and invite several students to share their thinking.\n\n*Demo notice: This is a sample AI response, not a verified curriculum answer. Please review and adapt it before classroom use.*";
    if (lower.includes("lesson plan") || lower.includes("plan a lesson")) {
      answer = "Here is a simple lesson structure you can adapt:\n\n**1. Learning objectives (5 min)** — Share two clear outcomes and explain what success looks like.\n**2. Warm-up (5 min)** — Ask a question connected to students’ daily lives.\n**3. Teach and model (10 min)** — Explain one concept at a time and demonstrate an example.\n**4. Guided practice (10 min)** — Let students work in pairs while you check their understanding.\n**5. Independent practice (7 min)** — Give a short task students can complete on their own.\n**6. Exit check (3 min)** — Ask one question that shows whether the objectives were met.\n\nTell me the **grade, subject, topic, and lesson duration** and I can help shape this into a more detailed plan.\n\n*Demo notice: Review this outline against your approved curriculum and textbook.*";
    } else if (lower.includes("multigrade") || lower.includes("two grades") || lower.includes("different grades")) {
      answer = "For a multigrade classroom, plan one shared theme with separate tasks for each grade:\n\n1. **Bring everyone together (5 min):** introduce a common topic using a story, object, picture, or question.\n2. **Explain the shared idea (5 min):** keep the explanation accessible to all learners.\n3. **Split into grade groups:** give each grade a task matched to its learning level.\n4. **Rotate support:** explain one task, then let the other group work independently with clear instructions.\n5. **Close together:** invite each group to share what they learned.\n\nUse peer helpers carefully, without making older students responsible for teaching the whole class.\n\n*Demo notice: This is general guidance. Match tasks to your local syllabus and students’ needs.*";
    } else if (lower.includes("classroom") || lower.includes("discipline") || lower.includes("behaviour") || lower.includes("behavior")) {
      answer = "Try a positive, predictable classroom routine:\n\n- Agree on 3–4 simple classroom expectations with students.\n- Teach and practise what each expectation looks and sounds like.\n- Use a quiet signal to regain attention instead of shouting.\n- Notice and praise specific positive behaviour.\n- Give short, clear instructions and check that students understood.\n- Speak privately and respectfully with a student who is struggling.\n\nIf a behaviour continues, look for its cause — task difficulty, unclear instructions, or a need for support — before choosing a response.";
    } else if (lower.includes("worksheet") || lower.includes("quiz") || lower.includes("mcq") || lower.includes("question")) {
      answer = "I can help prepare a balanced practice activity. A useful starting mix is:\n\n- **Remember:** 2 questions to recall key facts.\n- **Understand:** 2 questions to explain an idea in students’ own words.\n- **Apply:** 2 questions using the idea in a new example.\n- **Reflect:** 1 question asking what was easy or difficult.\n\nShare the grade, subject, topic, and number of questions to tailor the worksheet. Check the final questions and answer key before giving them to students.";
    }
    setChatMessages((current) => [...current, { role: "teacher", content: question }, { role: "assistant", content: answer }]);
    setChatInput("");
  };

  const selectNav = (label: string) => {
    setActive(label);
    setMobileOpen(false);
    if (label !== "Overview" && label !== "Lesson Planner" && label !== "AI Teaching Assistant" && label !== "Worksheets & Quizzes" && label !== "Multigrade Teaching" && label !== "My VATT Training" && label !== "Resource Library" && label !== "AI Textbook Scanner" && label !== "AI Voice Assistant") setNotice(label + " module selected — interactive module coming in a future build step.");
  };

  return (
    <div dir={direction} lang={language} className="min-h-screen bg-paper">
      {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-ink/40 lg:hidden" />}
      <aside className={`${direction === "rtl" ? "right-0 border-l border-r-0" : "left-0 border-r"} fixed inset-y-0 z-40 flex w-[264px] flex-col border-[#e8ece7] bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : direction === "rtl" ? "translate-x-full" : "-translate-x-full"}`}>
        <div className="flex h-[82px] items-center gap-3 border-b border-[#edf0ec] px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-white"><GraduationCap size={24} /></div>
          <div><div className="text-[19px] font-extrabold tracking-tight text-ink">VATT <span className="text-forest">AI</span></div><div className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">{t("Teaching companion")}</div></div>
          <button onClick={() => setMobileOpen(false)} className="ml-auto rounded-lg p-1 text-gray-400 lg:hidden"><X size={19}/></button>
        </div>
        <div className="px-4 pt-7">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">{t("Workspace")}</div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const selected = active === item.label;
              return <button key={item.label} onClick={() => selectNav(item.label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold transition ${selected ? "bg-mint text-forest" : "text-gray-500 hover:bg-gray-50 hover:text-ink"}`}>
                <Icon size={18} strokeWidth={selected ? 2.4 : 1.8}/><span>{t(item.label)}</span>{item.label === "My VATT Training" && <span className="ml-auto rounded-md bg-[#f1f3ef] px-1.5 py-0.5 text-[9px] text-gray-500">Demo</span>}
              </button>;
            })}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-[#f1f6f1] p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white text-forest"><Headphones size={17}/></div>
            <div className="text-sm font-bold text-ink">{t("Need a hand?")}</div>
            <p className="mt-1 text-[11px] leading-5 text-gray-500">{t("Explore teaching support and practical guidance.")}</p>
            <button onClick={() => selectNav("AI Teaching Assistant")} className="mt-3 flex items-center gap-1 text-xs font-bold text-forest">{t("Talk to AI assistant")} <ArrowUpRight size={14}/></button>
          </div>
          <button className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-500 hover:bg-gray-50"><Settings size={17}/> {t("Settings")} <span className="ml-auto text-[10px] text-gray-400">Demo</span></button>
        </div>
      </aside>

      <main className={`min-h-screen ${direction === "rtl" ? "lg:pr-[264px]" : "lg:pl-[264px]"}`}>
        <header className="sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-[#e8ece7] bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"><Menu size={20}/></button>
            <div><div className="text-xs font-medium text-gray-400">{t("Teacher workspace")} / <span className="text-forest">{t(active)}</span></div><div className="mt-1 text-lg font-extrabold tracking-tight text-ink">{t("Good morning, Teacher")} <span className="text-gold">✦</span></div></div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <label className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-500 sm:flex"><Languages size={15}/><select aria-label="Language" value={language} onChange={(e) => setLanguage(e.target.value as LanguageCode)} className="bg-transparent font-semibold text-ink outline-none">{languageOptions.map((option) => <option key={option.code} value={option.code}>{option.native}</option>)}</select></label>
            <button aria-label="Notifications" onClick={() => setNotice("You are all caught up. Notifications are sample demo content.")} className="relative rounded-xl border border-gray-200 p-2.5 text-gray-500"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold"/></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e3eee5] text-xs font-extrabold text-forest">HT</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-9 md:py-10">
          {notice && <div className="mb-5 flex items-center justify-between rounded-xl border border-[#dce9df] bg-[#f0f7f1] px-4 py-3 text-xs font-medium text-forest"><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}
          {active === "AI Teaching Assistant" ? (
            <section className="overflow-hidden rounded-[26px] border border-[#e8ece7] bg-white shadow-sm">
              <div className="flex flex-col gap-4 border-b border-[#edf0ec] bg-[#f8faf7] px-5 py-6 md:flex-row md:items-center md:justify-between md:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white"><Bot size={24}/></div>
                  <div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">VATT AI · Teaching support</div><h1 className="mt-1 text-xl font-extrabold text-ink md:text-2xl">{t("AI Teaching Assistant")}</h1><p className="mt-1 text-xs text-gray-500">{t("Practical ideas and guidance for your classroom.")}</p></div>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e5eae4] bg-white px-3 py-1.5 text-[10px] font-semibold text-gray-500"><span className="h-2 w-2 rounded-full bg-gold"/> Interactive prototype · Sample responses</span>
              </div>
              <div className="grid gap-0 lg:grid-cols-[1fr_260px]">
                <div className="flex min-h-[570px] flex-col">
                  <div className="flex-1 space-y-5 px-4 py-6 md:px-7">
                    {chatMessages.map((message, index) => <div key={index} className={`flex gap-3 ${message.role === "teacher" ? "flex-row-reverse" : ""}`}>
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${message.role === "teacher" ? "bg-[#e9eef5] text-[#5579a5]" : "bg-[#eaf4ed] text-forest"}`}>{message.role === "teacher" ? <Users size={17}/> : <Sparkles size={17}/>}</div>
                      <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-[13px] leading-6 md:max-w-[78%] ${message.role === "teacher" ? "rounded-tr-sm bg-forest text-white" : "rounded-tl-sm border border-[#edf0ec] bg-[#f8faf7] text-gray-700"}`}><div className="mb-1 text-[9px] font-bold uppercase tracking-[0.12em] opacity-60">{message.role === "teacher" ? "You" : "VATT AI assistant"}</div><p className="whitespace-pre-wrap">{message.content}</p></div>
                    </div>)}
                  </div>
                  <form onSubmit={(event) => { event.preventDefault(); sendChatMessage(); }} className="border-t border-[#edf0ec] bg-white p-4 md:p-6">
                    <label htmlFor="teacher-question" className="mb-2 block text-[11px] font-bold text-gray-500">{t("Your teaching question")}</label>
                    <div className="flex items-end gap-2 rounded-2xl border border-[#dfe7df] bg-white p-2 shadow-sm focus-within:border-forest">
                      <textarea id="teacher-question" value={chatInput} onChange={(event) => setChatInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendChatMessage(); } }} placeholder="e.g. How can I teach fractions using simple classroom activities?" rows={2} className="max-h-32 min-h-[48px] flex-1 resize-y bg-transparent px-2 py-2 text-sm text-ink outline-none placeholder:text-gray-400"/>
                      <button type="submit" disabled={!chatInput.trim()} className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-white transition hover:bg-[#103b2d] disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send message"><Send size={17}/></button>
                    </div>
                    <p className="mt-2 text-[10px] text-gray-400">Press Enter to send · Shift + Enter for a new line</p>
                  </form>
                </div>
                <aside className="border-t border-[#edf0ec] bg-[#fbfcfa] p-5 lg:border-l lg:border-t-0">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-ink"><Lightbulb size={16} className="text-[#b1873d]"/> Try asking</div>
                  <p className="mt-1 text-[10px] leading-5 text-gray-400">{t("Choose a sample question to explore the demo.")}</p>
                  <div className="mt-4 space-y-2">
                    {["Help me plan a 40-minute lesson.", "How can I manage a multigrade classroom?", "Suggest activities for a difficult topic.", "Create ideas for a short student quiz."].map((prompt) => <button key={prompt} onClick={() => sendChatMessage(prompt)} className="w-full rounded-xl border border-[#e8ece7] bg-white p-3 text-left text-[11px] font-semibold leading-5 text-gray-600 transition hover:border-[#b9d0bf] hover:bg-[#f4f8f4] hover:text-forest">{prompt}<ArrowUpRight size={13} className="mt-1 block text-gray-300"/></button>)}
                  </div>
                  <div className="mt-6 rounded-xl bg-[#f0f5ef] p-3"><div className="text-[10px] font-extrabold text-forest">A helpful reminder</div><p className="mt-1 text-[10px] leading-5 text-gray-500">Always review AI suggestions and align teaching materials with approved textbooks, curriculum, and local school guidance.</p></div>
                  <button onClick={() => setChatMessages([{ role: "assistant", content: "Assalam-o-Alaikum! I’m your VATT AI teaching companion. Ask me about lesson delivery, classroom activities, student engagement, or a difficult topic. What would you like help with today?" }])} className="mt-4 text-[10px] font-bold text-forest hover:underline">{t("Start a new conversation")}</button>
                </aside>
              </div>
              <div className="border-t border-[#edf0ec] bg-[#fffaf0] px-5 py-3 text-[10px] leading-5 text-[#8b6a2d]">Prototype disclosure: responses are generated from built-in examples in this demo. No live AI model, curriculum database, teacher account, or VATT service is connected.</div>
            </section>
          ) : active === "Lesson Planner" ? (
            <LessonPlanner uiLanguage={language} />
          ) : active === "Worksheets & Quizzes" ? (
            <WorksheetGenerator uiLanguage={language} />
          ) : active === "Multigrade Teaching" ? (
            <MultigradeAssistant uiLanguage={language} />
          ) : active === "My VATT Training" ? (
            <TrainingDashboard />
          ) : active === "Resource Library" ? (
            <ResourceLibrary />
          ) : active === "AI Textbook Scanner" ? (
            <TextbookScanner />
          ) : active === "AI Voice Assistant" ? (
            <VoiceAssistant />
          ) : (
          <>
          <section className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-10">
            <div className="relative z-10 max-w-[610px]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><Sparkles size={13}/> Your classroom, supported by AI</div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[38px]">{t("Make every lesson a learning moment.")}</h1>
              <p className="mt-3 max-w-[490px] text-sm leading-6 text-white/75">{t("Plan with confidence, create engaging activities, and find practical support for your classroom — all in one place.")}</p>
              <button onClick={() => selectNav("AI Teaching Assistant")} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-forest shadow-lg transition hover:-translate-y-0.5">{t("Explore AI assistant")} <ArrowUpRight size={15}/></button>
            </div>
            <div className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border border-white/10"/><div className="pointer-events-none absolute -right-1 -top-12 h-56 w-56 rounded-full border border-white/10"/>
            <div className="pointer-events-none absolute bottom-0 right-10 hidden h-40 w-40 items-center justify-center rounded-t-full bg-white/10 md:flex"><BookOpen size={68} strokeWidth={1} className="text-white/70"/></div>
            <div className="pointer-events-none absolute bottom-8 right-52 hidden h-14 w-14 items-center justify-center rounded-2xl bg-gold/20 text-gold md:flex"><Sparkles size={25}/></div>
          </section>

          <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Lesson plans created", value: "12", note: "+3 this week", icon: BookOpen, color: "text-forest", bg: "bg-[#eaf4ed]" },
              { label: "Worksheets prepared", value: "08", note: "Ready to review", icon: ClipboardList, color: "text-[#a47728]", bg: "bg-[#fbf3e2]" },
              { label: "VATT learning progress", value: "64%", note: "Sample demo progress", icon: Activity, color: "text-[#5579a5]", bg: "bg-[#edf2f8]" },
              { label: "Teaching support", value: "24/7", note: "AI assistant access", icon: Bot, color: "text-[#8066a7]", bg: "bg-[#f2eef8]" }
            ].map((stat) => { const Icon = stat.icon; return <div key={stat.label} className="rounded-2xl border border-[#e9ede8] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-gray-500">{stat.label}</span><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}><Icon size={18}/></span></div><div className="mt-4 flex items-end justify-between"><span className="text-[27px] font-extrabold tracking-tight text-ink">{stat.value}</span><span className="pb-1 text-[10px] font-semibold text-gray-400">{stat.note}</span></div></div>; })}
          </section>

          <section className="mt-9">
            <div className="mb-4 flex items-end justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">{t("Get started")}</div><h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink">{t("Your teaching tools")}</h2></div><button onClick={() => setNotice("All teaching tools are listed in the workspace menu.")} className="flex items-center gap-1 text-xs font-bold text-forest">{t("View all")} <ArrowUpRight size={14}/></button></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickTools.map((tool) => { const Icon = tool.icon; return <button key={tool.title} onClick={() => selectNav(tool.title.includes("lesson") ? "Lesson Planner" : tool.title.includes("worksheet") ? "Worksheets & Quizzes" : tool.title.includes("multigrade") ? "Multigrade Teaching" : "AI Teaching Assistant")} className="group rounded-2xl border border-[#e9ede8] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${tool.tone === "green" ? "bg-[#eaf4ed] text-forest" : tool.tone === "gold" ? "bg-[#fbf3e2] text-[#a47728]" : tool.tone === "blue" ? "bg-[#edf2f8] text-[#5579a5]" : "bg-[#f2eef8] text-[#8066a7]"}`}><Icon size={20}/></div><div className="flex items-center justify-between"><h3 className="text-sm font-extrabold text-ink">{tool.title}</h3><ArrowUpRight size={15} className="text-gray-300 transition group-hover:text-forest"/></div><p className="mt-2 text-[11px] leading-5 text-gray-500">{tool.detail}</p></button>; })}
            </div>
          </section>

          <section className="mt-9 grid gap-5 xl:grid-cols-[1.35fr_0.85fr]">
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
              <div className="flex items-center justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">Keep learning</div><h2 className="mt-1 text-lg font-extrabold text-ink">{t("Your VATT training")}</h2></div><span className="rounded-lg bg-[#f2f5f1] px-2.5 py-1.5 text-[10px] font-bold text-gray-500">Demo data</span></div>
              <div className="mt-5 flex gap-4 rounded-xl bg-[#f7f9f6] p-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e4efe6] text-forest"><GraduationCap size={21}/></div><div className="min-w-0 flex-1"><div className="text-sm font-bold text-ink">Effective Teaching Strategies</div><div className="mt-1 text-[11px] text-gray-500">Professional development · 6 modules</div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e5eae4]"><div className="h-full w-[64%] rounded-full bg-forest"/></div><div className="mt-2 text-[10px] font-semibold text-gray-400">64% completed · sample progress</div></div><button onClick={() => selectNav("My VATT Training")} className="self-start rounded-lg p-2 text-gray-400 hover:bg-white hover:text-forest"><ArrowUpRight size={16}/></button></div>
              <p className="mt-4 text-[11px] leading-5 text-gray-400">Course information and progress shown here are illustrative. Live VATT account and course integration has not yet been connected.</p>
            </div>
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
              <div className="flex items-center justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">Your day</div><h2 className="mt-1 text-lg font-extrabold text-ink">{t("Teaching checklist")}</h2></div><CalendarDays size={19} className="text-forest"/></div>
              <div className="mt-5 space-y-4">{["Prepare today’s lesson plan","Review student practice work","Explore one teaching strategy"].map((task, i) => <label key={task} className="flex cursor-pointer items-center gap-3 text-xs font-medium text-gray-600"><input type="checkbox" defaultChecked={i === 0} className="h-4 w-4 accent-[#174b3a]"/>{task}</label>)}</div>
              <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-[10px] text-gray-400"><Clock3 size={13}/> A simple planning aid for your day</div>
            </div>
          </section>
          <footer className="mt-10 flex flex-col gap-2 border-t border-[#e6ebe5] py-6 text-[10px] text-gray-400 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 VATT AI Demo · Built to support teachers in Balochistan</span><span className="font-semibold text-forest">Prototype — not an official VATT service</span></footer>
          </>
          )}
        </div>
      </main>
    </div>
  );
}
