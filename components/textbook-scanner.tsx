"use client";

import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, Clipboard, Download, FileImage, FileText, Lightbulb, ScanText, Sparkles, UploadCloud } from "lucide-react";

type SourceFile = { name: string; size: number; kind: "text" | "document" | "image" };

function makeSummary(text: string) {
  const sentences = text.replace(/\s+/g, " ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];
  return sentences.map((sentence) => sentence.trim()).filter(Boolean).slice(0, 4);
}

function makeKeywords(text: string) {
  const stop = new Set(["about","after","again","also","among","because","been","being","between","could","does","each","from","have","into","more","most","other","over","same","should","some","such","than","that","their","them","then","there","these","they","this","those","through","under","very","were","what","when","where","which","while","with","would","your","will","shall","must","learner","learners","teacher","teachers"]);
  const counts = new Map<string, number>();
  (text.toLowerCase().match(/[a-z][a-z-]{3,}/g) ?? []).forEach((word) => {
    if (!stop.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([word]) => word);
}

export default function TextbookScanner() {
  const [source, setSource] = useState<SourceFile | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [status, setStatus] = useState("Upload a text file, PDF or textbook image to begin.");
  const [error, setError] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [copied, setCopied] = useState(false);

  const wordCount = useMemo(() => extractedText.trim() ? extractedText.trim().split(/\s+/).length : 0, [extractedText]);
  const summary = useMemo(() => showResults ? makeSummary(extractedText) : [], [showResults, extractedText]);
  const keywords = useMemo(() => showResults ? makeKeywords(extractedText) : [], [showResults, extractedText]);
  const questions = useMemo(() => {
    if (!showResults) return [];
    const points = makeSummary(extractedText);
    return points.slice(0, 5).map((point, index) => ({
      prompt: index % 2 === 0 ? `Explain this idea in your own words: ${point.replace(/[.!?]$/, "")}.` : `Give one classroom or everyday example that illustrates: ${point.replace(/[.!?]$/, "")}.`,
      type: index % 2 === 0 ? "Short answer" : "Application"
    }));
  }, [showResults, extractedText]);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setError("");
    setShowResults(false);
    if (file.size > 10 * 1024 * 1024) {
      setError("This demo accepts files up to 10 MB. Please choose a smaller file.");
      return;
    }
    const name = file.name.toLowerCase();
    const isText = /\.(txt|md|csv)$/.test(name) || file.type.startsWith("text/");
    const isPdf = file.type === "application/pdf" || name.endsWith(".pdf");
    const isImage = file.type.startsWith("image/");
    if (!isText && !isPdf && !isImage) {
      setError("Unsupported file. Please upload a TXT, Markdown, CSV, PDF or image file.");
      return;
    }
    setSource({ name: file.name, size: file.size, kind: isText ? "text" : isPdf ? "document" : "image" });
    if (isText) {
      try {
        const text = await file.text();
        setExtractedText(text);
        setStatus("Text file read successfully. Review the text below, then generate teaching support.");
      } catch {
        setError("The text file could not be read. Try another file or paste the text below.");
      }
    } else {
      setExtractedText("");
      setStatus(isPdf
        ? "PDF uploaded. This prototype does not yet extract PDF text automatically. Paste text copied from the PDF into the text area below."
        : "Image uploaded. OCR is not connected in this prototype yet. Use a device OCR tool or type/paste the page text below.");
    }
  };

  const generate = () => {
    if (extractedText.trim().length < 40) {
      setError("Please add at least 40 characters of textbook text before generating teaching support.");
      setShowResults(false);
      return;
    }
    setError("");
    setShowResults(true);
  };

  const exportResults = () => {
    const content = [
      "VATT AI — TEXTBOOK STUDY NOTES",
      source ? `Source: ${source.name}` : "Source: Pasted text",
      "",
      "SUMMARY",
      ...summary.map((item) => `• ${item}`),
      "",
      "KEY CONCEPTS",
      keywords.join(", "),
      "",
      "SAMPLE QUESTIONS",
      ...questions.map((item, index) => `${index + 1}. [${item.type}] ${item.prompt}`),
      "",
      "Prototype note: locally generated study support; review against approved curriculum and textbook."
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "vatt-textbook-study-notes.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(extractedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Clipboard access is unavailable. You can select and copy the text manually.");
    }
  };

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-[26px] bg-forest px-6 py-8 text-white shadow-soft md:px-9 md:py-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#d8eadc]"><ScanText size={14}/> Textbook to teaching support</div>
          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">AI Textbook Scanner</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Add textbook content and turn it into concise study notes, key concepts and classroom questions.</p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-white/10"/>
        <div className="pointer-events-none absolute -right-1 -top-12 h-48 w-48 rounded-full border border-white/10"/>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
            <div className="flex items-center gap-2"><UploadCloud size={18} className="text-forest"/><h2 className="text-sm font-extrabold text-ink">1. Upload textbook material</h2></div>
            <label className="mt-4 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#dce6dc] bg-[#fafcf9] px-5 py-8 text-center transition hover:border-[#9ab9a2] hover:bg-[#f4f8f3]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf4ed] text-forest"><FileImage size={22}/></div>
              <span className="mt-3 text-xs font-extrabold text-ink">Choose a file to upload</span>
              <span className="mt-1 text-[10px] leading-5 text-gray-400">TXT, MD, CSV, PDF or image · Maximum 10 MB</span>
              <input type="file" accept=".txt,.md,.csv,.pdf,image/*,text/*" className="sr-only" onChange={(event) => handleFile(event.target.files?.[0])}/>
            </label>
            {source && <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#e8ece7] p-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f1f6f1] text-forest">{source.kind === "text" ? <FileText size={17}/> : <FileImage size={17}/>}</div><div className="min-w-0 flex-1"><div className="truncate text-xs font-bold text-ink">{source.name}</div><div className="mt-1 text-[9px] text-gray-400">{(source.size / 1024).toFixed(1)} KB · {source.kind === "text" ? "Text file" : source.kind === "document" ? "PDF document" : "Image file"}</div></div><CheckCircle2 size={17} className="text-forest"/></div>}
            <p className="mt-3 rounded-xl bg-[#f7f9f6] p-3 text-[10px] leading-5 text-gray-500">{status}</p>
          </div>

          <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
            <div className="flex items-center justify-between gap-2"><div><h2 className="text-sm font-extrabold text-ink">2. Review or paste extracted text</h2><p className="mt-1 text-[10px] text-gray-400">You can edit the text before generating study support.</p></div><span className="text-[10px] font-semibold text-gray-400">{wordCount} words</span></div>
            <textarea value={extractedText} onChange={(event) => { setExtractedText(event.target.value); setShowResults(false); }} rows={12} placeholder="Paste textbook paragraphs or type the text from a scanned page here..." className="mt-4 w-full resize-y rounded-xl border border-[#e3e9e2] bg-[#fcfdfb] p-3 text-xs leading-6 text-gray-700 outline-none transition focus:border-forest"/>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2"><button onClick={copyText} disabled={!extractedText.trim()} className="inline-flex items-center gap-2 rounded-lg border border-[#e5ebe4] px-3 py-2 text-[10px] font-bold text-gray-500 disabled:opacity-40"><Clipboard size={13}/>{copied ? "Copied" : "Copy text"}</button><button onClick={generate} disabled={!extractedText.trim()} className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#103b2d] disabled:cursor-not-allowed disabled:opacity-40"><Sparkles size={14}/> Generate teaching support</button></div>
            {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-[10px] leading-5 text-red-700">{error}</p>}
          </div>
        </div>

        <div className="space-y-5">
          {!showResults ? <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfe7df] bg-white p-8 text-center"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f6f1] text-forest"><Lightbulb size={25}/></div><h2 className="mt-4 text-base font-extrabold text-ink">Your teaching notes will appear here</h2><p className="mt-2 max-w-sm text-xs leading-6 text-gray-400">Upload a text file or paste textbook content, then generate a summary, key concepts and sample questions.</p><div className="mt-5 grid w-full max-w-sm grid-cols-3 gap-2 text-[9px] font-semibold text-gray-400"><div className="rounded-lg bg-[#f7f9f6] p-3"><BookOpen size={16} className="mx-auto mb-2 text-forest"/>Summary</div><div className="rounded-lg bg-[#f7f9f6] p-3"><Sparkles size={16} className="mx-auto mb-2 text-forest"/>Concepts</div><div className="rounded-lg bg-[#f7f9f6] p-3"><FileText size={16} className="mx-auto mb-2 text-forest"/>Questions</div></div></div> : <>
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6">
              <div className="flex items-center justify-between"><div><div className="text-[9px] font-bold uppercase tracking-[0.14em] text-forest">Generated study support</div><h2 className="mt-1 text-base font-extrabold text-ink">Textbook summary</h2></div><span className="rounded-lg bg-[#f2f5f1] px-2 py-1 text-[9px] font-bold text-gray-500">Local demo</span></div>
              <ul className="mt-4 space-y-3">{summary.map((item, index) => <li key={index} className="flex gap-3 text-xs leading-6 text-gray-600"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eaf4ed] text-[9px] font-extrabold text-forest">{index + 1}</span>{item}</li>)}</ul>
            </div>
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6"><h2 className="text-sm font-extrabold text-ink">Key concepts and terms</h2><p className="mt-1 text-[10px] text-gray-400">Frequent terms identified from the supplied text.</p><div className="mt-4 flex flex-wrap gap-2">{keywords.length ? keywords.map((word) => <span key={word} className="rounded-full bg-[#f1f6f1] px-3 py-1.5 text-[10px] font-semibold text-forest">{word}</span>) : <p className="text-xs text-gray-400">No English keywords found. You can still use the summary and questions.</p>}</div></div>
            <div className="rounded-2xl border border-[#e9ede8] bg-white p-5 md:p-6"><div className="flex items-center gap-2"><FileText size={16} className="text-forest"/><h2 className="text-sm font-extrabold text-ink">Sample classroom questions</h2></div><div className="mt-4 space-y-3">{questions.map((item, index) => <div key={index} className="rounded-xl bg-[#f8faf7] p-3"><div className="mb-1 text-[9px] font-bold uppercase tracking-[0.1em] text-forest">Question {index + 1} · {item.type}</div><p className="text-xs leading-5 text-gray-600">{item.prompt}</p></div>)}</div><button onClick={exportResults} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-bold text-white hover:bg-[#103b2d]"><Download size={14}/> Download study notes</button></div>
          </>}
        </div>
      </div>

      <div className="rounded-xl border border-[#f0e6cb] bg-[#fffaf0] p-4 text-[10px] leading-5 text-[#8b6a2d]">Prototype notice: direct text-file reading and local text analysis are available in this demo. PDF/image OCR and AI model processing are not connected. The summary and questions are rule-based examples, not authoritative curriculum interpretations. Review all outputs against approved textbooks and teaching guidance. Uploaded files are processed in this browser and are not sent to a VATT server by this feature.</div>
    </section>
  );
}
