"use client";

import { useEffect, useRef, useState } from "react";
import { Headphones, Mic, MicOff, Volume2, VolumeX, Send, Sparkles, RotateCcw, Info } from "lucide-react";

type Message = { role: "teacher" | "assistant"; text: string };
type SpeechRecognitionResultLike = { 0: { transcript: string }; isFinal: boolean };
type SpeechRecognitionEventLike = { results: ArrayLike<SpeechRecognitionResultLike> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

const welcome: Message = {
  role: "assistant",
  text: "Assalam-o-Alaikum, Teacher! I am the VATT AI Voice Assistant demo. Tap the microphone and ask a teaching question, or type your question below. I can demonstrate a sample response and read it aloud."
};

function createDemoAnswer(question: string) {
  const q = question.toLowerCase();
  if (q.includes("multigrade") || q.includes("two grades")) {
    return "For a multigrade class, begin with one shared topic. Give each grade a task at its level, explain the first task clearly, then rotate between groups while the others work independently or in pairs. Finish with a short shared review. Adapt the tasks to your approved textbook.";
  }
  if (q.includes("reading") || q.includes("literacy")) {
    return "Try a short shared-reading routine. First, introduce two or three key words. Read a short passage aloud while students follow. Ask pairs to take turns reading, then invite them to explain the main idea in their own words. Support learners with picture clues and familiar examples.";
  }
  if (q.includes("math") || q.includes("mathematics") || q.includes("fractions")) {
    return "Use simple objects to make mathematics visible. For fractions, fold a sheet of paper into equal parts and shade one part at a time. Ask learners to describe what each part represents, compare examples, and explain their reasoning to a partner.";
  }
  if (q.includes("lesson") || q.includes("plan")) {
    return "A simple lesson can include a five-minute warm-up, a short teacher explanation and demonstration, guided pair practice, independent work, and a final exit question. State the learning objective at the beginning and check it again at the end.";
  }
  return "Start by identifying one clear learning goal. Connect the topic to something familiar in students’ daily lives, demonstrate the task, and let learners practise in pairs or small groups. Check understanding with one short question, then give extra support or an extension task as needed.";
}

export default function VoiceAssistant() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [question, setQuestion] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("Voice input depends on browser support and microphone permission.");
  const [voiceOutput, setVoiceOutput] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, []);

  const submitQuestion = (value?: string) => {
    const prompt = (value ?? question).trim();
    if (!prompt) return;
    const answer = createDemoAnswer(prompt);
    setMessages((current) => [...current, { role: "teacher", text: prompt }, { role: "assistant", text: answer }]);
    setQuestion("");
    if (voiceOutput && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(answer);
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!Recognition) {
      setNotice("Speech recognition is not supported in this browser. Try a recent version of Chrome or Edge, or type your question.");
      return;
    }
    try {
      const recognition = new Recognition();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results).map((result) => result[0].transcript).join(" ").trim();
        if (transcript) {
          setQuestion(transcript);
          setNotice("Your speech was recognised. Review the text and press Send.");
        }
      };
      recognition.onerror = () => {
        setListening(false);
        setNotice("Microphone or speech recognition could not start. Check browser permission and try again.");
      };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
      setNotice("Listening… speak your teaching question clearly.");
    } catch {
      setListening(false);
      setNotice("Could not start microphone input. Check permission and try again.");
    }
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  };

  const reset = () => {
    recognitionRef.current?.stop();
    stopSpeaking();
    setMessages([welcome]);
    setQuestion("");
    setListening(false);
    setNotice("Conversation reset.");
  };

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><Headphones size={14}/> Speak, listen and learn</div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">AI Voice Assistant</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Ask a classroom question using your voice or keyboard, and hear a sample teaching response.</p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/10"/>
        <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-white/10"/>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_280px]">
        <div className="overflow-hidden rounded-2xl border border-[#e9ede8] bg-white">
          <div className="flex items-center justify-between border-b border-[#edf0ec] px-5 py-4">
            <div><h2 className="text-sm font-extrabold text-ink">Teacher conversation</h2><p className="mt-1 text-[10px] text-gray-400">Sample responses · browser voice tools</p></div>
            <button onClick={reset} className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5ebe4] px-3 py-2 text-[10px] font-bold text-gray-500 hover:bg-gray-50"><RotateCcw size={12}/> Reset</button>
          </div>
          <div className="max-h-[520px] min-h-[360px] space-y-4 overflow-y-auto bg-[#fbfcfa] p-4 md:p-6">
            {messages.map((message, index) => <div key={index} className={`flex ${message.role === "teacher" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-6 ${message.role === "teacher" ? "rounded-tr-sm bg-forest text-white" : "rounded-tl-sm border border-[#edf0ec] bg-white text-gray-600"}`}>
                <div className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] opacity-60">{message.role === "teacher" ? "You" : <><Sparkles size={11}/> VATT AI assistant</>}</div>
                {message.text}
              </div>
            </div>)}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); submitQuestion(); }} className="border-t border-[#edf0ec] p-4 md:p-5">
            <label htmlFor="voice-question" className="mb-2 block text-[10px] font-bold text-gray-500">Ask a teaching question</label>
            <div className="flex items-end gap-2 rounded-xl border border-[#dfe7df] bg-white p-2 focus-within:border-forest">
              <textarea id="voice-question" rows={2} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. How can I teach fractions with simple objects?" className="min-h-[44px] flex-1 resize-y bg-transparent px-2 py-2 text-xs text-ink outline-none placeholder:text-gray-400"/>
              <button type="submit" disabled={!question.trim()} aria-label="Send question" className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-white disabled:opacity-40"><Send size={16}/></button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" onClick={listening ? () => recognitionRef.current?.stop() : startListening} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold ${listening ? "bg-red-50 text-red-700" : "bg-[#eaf4ed] text-forest"}`}>{listening ? <><MicOff size={14}/> Stop listening</> : <><Mic size={14}/> Speak question</>}</button>
              <button type="button" onClick={() => setVoiceOutput((value) => !value)} className="inline-flex items-center gap-2 rounded-xl border border-[#e5ebe4] px-3 py-2.5 text-xs font-bold text-gray-500">{voiceOutput ? <Volume2 size={14}/> : <VolumeX size={14}/>} Voice {voiceOutput ? "on" : "off"}</button>
              {speaking && <button type="button" onClick={stopSpeaking} className="rounded-xl border border-[#e5ebe4] px-3 py-2.5 text-xs font-bold text-gray-500">Stop audio</button>}
            </div>
            <p className="mt-3 text-[10px] leading-5 text-gray-400">{notice}</p>
          </form>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#e9ede8] bg-white p-5">
            <h2 className="text-sm font-extrabold text-ink">Try asking</h2>
            <div className="mt-3 space-y-2">{["How can I teach fractions?", "Give me a multigrade teaching tip.", "Suggest a reading activity.", "Help me plan a lesson."].map((prompt) => <button key={prompt} onClick={() => submitQuestion(prompt)} className="w-full rounded-xl border border-[#e8ece7] bg-[#fbfcfa] p-3 text-left text-[10px] font-semibold leading-5 text-gray-600 hover:border-[#b9d0bf] hover:text-forest">{prompt}</button>)}</div>
          </div>
          <div className="rounded-2xl bg-[#f1f6f1] p-5">
            <div className="flex items-center gap-2 text-xs font-extrabold text-forest"><Info size={15}/> Demo limitations</div>
            <ul className="mt-3 space-y-2 text-[10px] leading-5 text-gray-500">
              <li>• Answers come from built-in examples, not a live AI model.</li>
              <li>• Speech recognition support varies by browser and language.</li>
              <li>• Spoken output uses your browser’s available voice.</li>
              <li>• First version uses English speech recognition.</li>
            </ul>
          </div>
        </aside>
      </div>
      <div className="rounded-xl border border-[#f0e6cb] bg-[#fffaf0] p-4 text-[10px] leading-5 text-[#8b6a2d]">Prototype notice: microphone access requires your permission. Speech recognition and speech playback run through browser capabilities; availability and accuracy vary by device. This feature does not send audio to VATT and is not connected to a live AI service. Review all sample teaching guidance against approved textbooks and curriculum.</div>
    </section>
  );
}
