"use client";

import { useState } from "react";
import {
  Activity, ArrowUpRight, BookOpen, BookOpenCheck, Bot, CalendarDays,
  CheckCircle2, ChevronDown, ClipboardList, FileQuestion, GraduationCap,
  Headphones, Home, Languages, Library, Menu, MessageCircle, Search,
  Settings, Sparkles, Users, X, Bell, Clock3, Plus, Download
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: Home },
  { label: "AI Teaching Assistant", icon: Bot },
  { label: "Lesson Planner", icon: BookOpen },
  { label: "Worksheets & Quizzes", icon: FileQuestion },
  { label: "Multigrade Teaching", icon: Users },
  { label: "Teacher Coach", icon: GraduationCap },
  { label: "Resource Library", icon: Library },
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
  const [language, setLanguage] = useState("English");
  const [notice, setNotice] = useState("");

  const selectNav = (label: string) => {
    setActive(label);
    setMobileOpen(false);
    if (label !== "Overview") setNotice(label + " module selected — interactive module coming in the next build step.");
  };

  return (
    <div className="min-h-screen bg-paper">
      {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-ink/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col border-r border-[#e8ece7] bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[82px] items-center gap-3 border-b border-[#edf0ec] px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-white"><GraduationCap size={24} /></div>
          <div><div className="text-[19px] font-extrabold tracking-tight text-ink">VATT <span className="text-forest">AI</span></div><div className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">Teaching companion</div></div>
          <button onClick={() => setMobileOpen(false)} className="ml-auto rounded-lg p-1 text-gray-400 lg:hidden"><X size={19}/></button>
        </div>
        <div className="px-4 pt-7">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">Workspace</div>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const selected = active === item.label;
              return <button key={item.label} onClick={() => selectNav(item.label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold transition ${selected ? "bg-mint text-forest" : "text-gray-500 hover:bg-gray-50 hover:text-ink"}`}>
                <Icon size={18} strokeWidth={selected ? 2.4 : 1.8}/><span>{item.label}</span>{item.label === "My VATT Training" && <span className="ml-auto rounded-md bg-[#f1f3ef] px-1.5 py-0.5 text-[9px] text-gray-500">Demo</span>}
              </button>;
            })}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-[#f1f6f1] p-4">
            <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-xl bg-white text-forest"><Headphones size={17}/></div>
            <div className="text-sm font-bold text-ink">Need a hand?</div>
            <p className="mt-1 text-[11px] leading-5 text-gray-500">Explore teaching support and practical guidance.</p>
            <button onClick={() => selectNav("AI Teaching Assistant")} className="mt-3 flex items-center gap-1 text-xs font-bold text-forest">Talk to AI assistant <ArrowUpRight size={14}/></button>
          </div>
          <button className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-gray-500 hover:bg-gray-50"><Settings size={17}/> Settings <span className="ml-auto text-[10px] text-gray-400">Demo</span></button>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-[264px]">
        <header className="sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-[#e8ece7] bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"><Menu size={20}/></button>
            <div><div className="text-xs font-medium text-gray-400">Teacher workspace / <span className="text-forest">{active}</span></div><div className="mt-1 text-lg font-extrabold tracking-tight text-ink">Good morning, Teacher <span className="text-gold">✦</span></div></div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <label className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-500 sm:flex"><Languages size={15}/><select aria-label="Language" value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-transparent font-semibold text-ink outline-none"><option>English</option><option>اردو</option><option>بلوچی</option><option>براہوی</option><option>پښتو</option></select></label>
            <button aria-label="Notifications" onClick={() => setNotice("You are all caught up. Notifications are sample demo content.")} className="relative rounded-xl border border-gray-200 p-2.5 text-gray-500"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold"/></button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e3eee5] text-xs font-extrabold text-forest">HT</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-9 md:py-10">
          {notice && <div className="mb-5 flex items-center justify-between rounded-xl border border-[#dce9df] bg-[#f0f7f1] px-4 py-3 text-xs font-medium text-forest"><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}
          <section className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-10">
            <div className="relative z-10 max-w-[610px]">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><Sparkles size={13}/> Your classroom, supported by AI</div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[38px]">Make every lesson<br className="hidden sm:block"/> a learning moment.</h1>
              <p className="mt-3 max-w-[490px] text-sm leading-6 text-white/75">Plan with confidence, create engaging activities, and find practical support for your classroom — all in one place.</p>
              <button onClick={() => selectNav("AI Teaching Assistant")} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-forest shadow-lg transition hover:-translate-y-0.5">Explore AI assistant <ArrowUpRight size={15}/></button>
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
            <div className="mb-4 flex items-end justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">Get started</div><h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink">Your teaching tools</h2></div><button onClick={() => setNotice("All teaching tools are listed in the workspace menu.")} className="flex items-center gap-1 text-xs font-bold text-forest">View all <ArrowUpRight size={14}/></button></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickTools.map((tool) => { const Icon = tool.icon; return <button key={tool.title} onClick={() => selectNav(tool.title.includes("lesson") ? "Lesson Planner" : tool.title.includes("worksheet") ? "Worksheets & Quizzes" : tool.title.includes("multigrade") ? "Multigrade Teaching" : "AI Teaching Assistant")} className="group rounded-2xl border border-[#e9ede8] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft"><div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${tool.tone === "green" ? "bg-[#eaf4ed] text-forest" : tool.tone === "gold" ? "bg-[#fbf3e2] text-[#a47728]" : tool.tone === "blue" ? "bg-[#edf2f8] text-[#5579a5]" : "bg-[#f2eef8] text-[#8066a7]"}`}><Icon size={20}/></div><div className="flex items-center justify-between"><h3 className="text-sm font-extrabold text-ink">{tool.title}</h3><ArrowUpRight size={15} className="text-gray-300 transition group-hover:text-forest"/></div><p className="mt-2 text-[11px] leading-5 text-gray-500">{tool.detail}</p></button>; })}
            </div>
          </section>

          <section className="mt-9 grid gap-5 xl:grid-cols-[1.35fr_0.85fr]">
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
              <div className="flex items-center justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">Keep learning</div><h2 className="mt-1 text-lg font-extrabold text-ink">Your VATT training</h2></div><span className="rounded-lg bg-[#f2f5f1] px-2.5 py-1.5 text-[10px] font-bold text-gray-500">Demo data</span></div>
              <div className="mt-5 flex gap-4 rounded-xl bg-[#f7f9f6] p-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e4efe6] text-forest"><GraduationCap size={21}/></div><div className="min-w-0 flex-1"><div className="text-sm font-bold text-ink">Effective Teaching Strategies</div><div className="mt-1 text-[11px] text-gray-500">Professional development · 6 modules</div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e5eae4]"><div className="h-full w-[64%] rounded-full bg-forest"/></div><div className="mt-2 text-[10px] font-semibold text-gray-400">64% completed · sample progress</div></div><button onClick={() => selectNav("My VATT Training")} className="self-start rounded-lg p-2 text-gray-400 hover:bg-white hover:text-forest"><ArrowUpRight size={16}/></button></div>
              <p className="mt-4 text-[11px] leading-5 text-gray-400">Course information and progress shown here are illustrative. Live VATT account and course integration has not yet been connected.</p>
            </div>
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
              <div className="flex items-center justify-between"><div><div className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">Your day</div><h2 className="mt-1 text-lg font-extrabold text-ink">Teaching checklist</h2></div><CalendarDays size={19} className="text-forest"/></div>
              <div className="mt-5 space-y-4">{["Prepare today’s lesson plan","Review student practice work","Explore one teaching strategy"].map((task, i) => <label key={task} className="flex cursor-pointer items-center gap-3 text-xs font-medium text-gray-600"><input type="checkbox" defaultChecked={i === 0} className="h-4 w-4 accent-[#174b3a]"/>{task}</label>)}</div>
              <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-[10px] text-gray-400"><Clock3 size={13}/> A simple planning aid for your day</div>
            </div>
          </section>
          <footer className="mt-10 flex flex-col gap-2 border-t border-[#e6ebe5] py-6 text-[10px] text-gray-400 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 VATT AI Demo · Built to support teachers in Balochistan</span><span className="font-semibold text-forest">Prototype — not an official VATT service</span></footer>
        </div>
      </main>
    </div>
  );
}
