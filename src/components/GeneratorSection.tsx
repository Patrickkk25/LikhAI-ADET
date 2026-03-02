import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/slider";

type ContentType = "poem" | "essay" | "story";

const contentTypes: { id: ContentType; label: string; icon: string }[] = [
  { id: "poem", label: "Poem", icon: "🖊" },
  { id: "essay", label: "Essay", icon: "📝" },
  { id: "story", label: "Storytelling", icon: "📖" },
];

const genreOptions: Record<ContentType, string[]> = {
  poem: ["Romantic", "Haiku", "Sonnet", "Free Verse", "Elegy", "Ode", "Epic", "Lyric"],
  essay: ["Argumentative", "Descriptive", "Narrative", "Expository", "Analytical", "Persuasive"],
  story: ["Fantasy", "Science Fiction", "Romance", "Mystery", "Horror", "Adventure", "Literary Fiction", "Thriller"],
};

const fieldLabels: Record<ContentType, { theme: string; genre: string }> = {
  poem: { theme: "Theme or Subject", genre: "Poetry Style" },
  essay: { theme: "Topic or Argument", genre: "Essay Type" },
  story: { theme: "Story Concept or Hook", genre: "Genre" },
};

const languages = ["English", "Hindi", "Bengali", "Tamil", "Telugu", "Marathi", "Urdu", "Punjabi", "Spanish", "French"];

export default function GeneratorSection() {
  const ref = useRef(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [contentType, setContentType] = useState<ContentType>("poem");
  const [theme, setTheme] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("English");
  const [wordCount, setWordCount] = useState([300]);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleContentTypeChange = (type: ContentType) => {
    setContentType(type);
    setGenre("");
  };

  const buildPrompt = () => {
    const typeLabel =
      contentType === "poem" ? "poem" : contentType === "essay" ? "essay" : "short story";
    return `You are a creative writing assistant. Write a ${typeLabel} in ${language}.
Theme/Topic: ${theme}
${contentType === "poem" ? "Poetry Style" : contentType === "essay" ? "Essay Type" : "Genre"}: ${genre || "Any"}
Target length: approximately ${wordCount[0]} words.

Please write a high-quality, well-structured ${typeLabel}. 
${contentType === "poem" ? "Use evocative imagery and appropriate line breaks." : ""}
${contentType === "essay" ? "Include a clear introduction, body paragraphs, and conclusion." : ""}
${contentType === "story" ? "Include engaging characters, setting, and a satisfying narrative arc." : ""}

Output only the ${typeLabel} itself — no preamble, no meta-commentary.`;
  };

  const handleGenerate = async () => {
    if (!theme.trim()) return;
    setLoading(true);
    setError(null);
    setOutput(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API key not configured.");

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: buildPrompt() }] }],
            generationConfig: { temperature: 0.9, maxOutputTokens: 1500 },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error?.message || "Generation failed.");
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("No content generated.");
      setOutput(text);

      // Scroll to output
      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    } catch (e: any) {
      setError(e.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!output) return;
    const jsPDFModule = await import("jspdf");
    const jsPDF = jsPDFModule.default;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

    const margin = 25;
    const pageWidth = doc.internal.pageSize.getWidth();
    const contentWidth = pageWidth - margin * 2;

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(28, 26, 23);
    doc.text("LikhAI", margin, margin);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(120, 115, 108);
    const typeLabel =
      contentType === "poem" ? "Poem" : contentType === "essay" ? "Essay" : "Short Story";
    doc.text(`${typeLabel} · ${language} · Theme: ${theme}`, margin, margin + 8);

    // Divider
    doc.setDrawColor(92, 74, 228);
    doc.setLineWidth(0.5);
    doc.line(margin, margin + 14, pageWidth - margin, margin + 14);

    // Content
    doc.setFont("times", "normal");
    doc.setFontSize(12);
    doc.setTextColor(28, 26, 23);

    const lines = doc.splitTextToSize(output, contentWidth);
    let y = margin + 24;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.getHeight();

    for (const line of lines) {
      if (y + lineHeight > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lineHeight;
    }

    // Footer
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(150, 145, 140);
    doc.text("Generated by LikhAI · Powered by Google Gemini", margin, pageHeight - 12);

    doc.save(`likhai-${contentType}-${Date.now()}.pdf`);
  };

  return (
    <section
      id="generator"
      className="bg-[#F5F0E8] py-32 px-6 lg:px-12 relative overflow-hidden"
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-6 h-[2px] bg-[#5C4AE4]" />
          <span className="font-['Syne'] text-xs font-bold text-[#5C4AE4] uppercase tracking-[0.2em]">
            Generator
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-['Fraunces'] font-black italic text-[#1C1A17] leading-tight mb-16"
          style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
        >
          Compose something{" "}
          <span className="text-[#5C4AE4]">extraordinary.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left — Controls */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Content type selector */}
            <div>
              <label className="font-['Syne'] text-xs font-bold text-[#1C1A17]/50 uppercase tracking-[0.15em] block mb-4">
                Content Type
              </label>
              <div className="flex gap-2">
                {contentTypes.map((ct) => (
                  <button
                    key={ct.id}
                    onClick={() => handleContentTypeChange(ct.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 font-['Plus_Jakarta_Sans'] text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                      contentType === ct.id
                        ? "border-[#5C4AE4] bg-[#5C4AE4] text-white shadow-lg shadow-[#5C4AE4]/25"
                        : "border-[#1C1A17]/15 bg-white/60 text-[#1C1A17]/70 hover:border-[#5C4AE4]/40 hover:text-[#1C1A17]"
                    }`}
                  >
                    <span>{ct.icon}</span>
                    <span>{ct.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Theme input */}
            <div>
              <label className="font-['Syne'] text-xs font-bold text-[#1C1A17]/50 uppercase tracking-[0.15em] block mb-3">
                {fieldLabels[contentType].theme}
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder={
                  contentType === "poem"
                    ? "e.g. Monsoon nostalgia, lost love..."
                    : contentType === "essay"
                    ? "e.g. Climate change and youth activism..."
                    : "e.g. A lighthouse keeper with a secret..."
                }
                className="w-full font-['Plus_Jakarta_Sans'] text-base text-[#1C1A17] bg-white/70 border-2 border-[#1C1A17]/12 rounded-xl px-5 py-4 placeholder:text-[#1C1A17]/30 focus:outline-none focus:border-[#5C4AE4] focus:bg-white transition-all duration-200"
              />
            </div>

            {/* Genre + Language row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-['Syne'] text-xs font-bold text-[#1C1A17]/50 uppercase tracking-[0.15em] block mb-3">
                  {fieldLabels[contentType].genre}
                </label>
                <div className="relative">
                  <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full font-['Plus_Jakarta_Sans'] text-sm text-[#1C1A17] bg-white/70 border-2 border-[#1C1A17]/12 rounded-xl px-5 py-4 focus:outline-none focus:border-[#5C4AE4] focus:bg-white transition-all duration-200 appearance-none cursor-pointer"
                  >
                    <option value="">Any style</option>
                    {genreOptions[contentType].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#1C1A17]/40">
                    ↓
                  </div>
                </div>
              </div>

              <div>
                <label className="font-['Syne'] text-xs font-bold text-[#1C1A17]/50 uppercase tracking-[0.15em] block mb-3">
                  Language
                </label>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full font-['Plus_Jakarta_Sans'] text-sm text-[#1C1A17] bg-white/70 border-2 border-[#1C1A17]/12 rounded-xl px-5 py-4 focus:outline-none focus:border-[#5C4AE4] focus:bg-white transition-all duration-200 appearance-none cursor-pointer"
                  >
                    {languages.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#1C1A17]/40">
                    ↓
                  </div>
                </div>
              </div>
            </div>

            {/* Word count slider */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="font-['Syne'] text-xs font-bold text-[#1C1A17]/50 uppercase tracking-[0.15em]">
                  Word Count
                </label>
                <span className="font-['Fraunces'] font-bold text-[#5C4AE4] text-lg italic">
                  ~{wordCount[0]}
                </span>
              </div>
              <div className="[&_[role=slider]]:bg-[#5C4AE4] [&_[role=slider]]:border-[#5C4AE4] [&_[role=slider]]:w-5 [&_[role=slider]]:h-5 [&_[role=slider]]:shadow-md [&_.bg-primary]:bg-[#5C4AE4] [&_.bg-primary\/20]:bg-[#1C1A17]/10">
                <Slider
                  value={wordCount}
                  onValueChange={setWordCount}
                  min={50}
                  max={1000}
                  step={50}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/30">50</span>
                <span className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/30">1000</span>
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={!theme.trim() || loading}
              className={`w-full font-['Plus_Jakarta_Sans'] font-bold text-base py-5 rounded-2xl transition-all duration-300 ${
                !theme.trim() || loading
                  ? "bg-[#1C1A17]/20 text-[#1C1A17]/30 cursor-not-allowed"
                  : "bg-[#1C1A17] text-[#F5F0E8] hover:bg-[#5C4AE4] hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-[#5C4AE4]/30"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <LoadingDots />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Generate ✦
                </span>
              )}
            </button>
          </motion.div>

          {/* Right — Output */}
          <motion.div
            ref={outputRef}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {!output && !loading && !error && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[520px] border-2 border-dashed border-[#1C1A17]/15 rounded-2xl flex flex-col items-center justify-center p-10 text-center"
                >
                  <div className="font-['Fraunces'] italic text-[8rem] leading-none opacity-10 text-[#1C1A17] mb-4">
                    ✦
                  </div>
                  <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/40 text-base">
                    Your composition will appear here.
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/25 text-sm mt-2">
                    Fill in the form and click Generate.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[520px] border-2 border-[#5C4AE4]/20 rounded-2xl bg-white/50 flex flex-col items-center justify-center p-10 gap-6"
                >
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-6 bg-[#5C4AE4] rounded-full"
                        animate={{ scaleY: [0.4, 1, 0.4] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.12,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                  <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/50 text-sm">
                    Crafting your composition...
                  </p>
                </motion.div>
              )}

              {error && !loading && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="min-h-[520px] border-2 border-red-300/40 rounded-2xl bg-red-50/50 flex flex-col items-center justify-center p-10 text-center"
                >
                  <div className="text-4xl mb-4">⚠️</div>
                  <p className="font-['Plus_Jakarta_Sans'] font-semibold text-red-700 text-base mb-2">
                    Generation failed
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] text-red-600/70 text-sm mb-6 max-w-xs">
                    {error}
                  </p>
                  <button
                    onClick={handleGenerate}
                    className="font-['Plus_Jakarta_Sans'] font-semibold text-sm text-white bg-[#5C4AE4] px-6 py-3 rounded-xl hover:bg-[#4a38d4] transition-colors"
                  >
                    Try Again
                  </button>
                </motion.div>
              )}

              {output && !loading && (
                <motion.div
                  key="output"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="border-2 border-[#5C4AE4]/20 rounded-2xl bg-white shadow-xl shadow-[#5C4AE4]/8 overflow-hidden">
                    {/* Paper header */}
                    <div className="px-8 py-5 border-b border-[#1C1A17]/8 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">
                          {contentTypes.find((c) => c.id === contentType)?.icon}
                        </span>
                        <div>
                          <p className="font-['Syne'] text-xs font-bold text-[#5C4AE4] uppercase tracking-[0.15em]">
                            {contentType === "poem"
                              ? "Poem"
                              : contentType === "essay"
                              ? "Essay"
                              : "Short Story"}
                          </p>
                          <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/40">
                            {theme} · {language}
                          </p>
                        </div>
                      </div>
                      <span className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/30">
                        via LikhAI
                      </span>
                    </div>

                    {/* Dot grid background for output */}
                    <div className="relative">
                      <div
                        className="absolute inset-0 opacity-[0.4] pointer-events-none"
                        style={{
                          backgroundImage: `radial-gradient(circle, #1C1A17 0.8px, transparent 0.8px)`,
                          backgroundSize: "20px 20px",
                        }}
                      />
                      <div className="relative z-10 px-8 py-8 max-h-[420px] overflow-y-auto">
                        <OutputText text={output} contentType={contentType} />
                      </div>
                    </div>
                  </div>

                  {/* Export button */}
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={handleExportPDF}
                    className="w-full font-['Plus_Jakarta_Sans'] font-semibold text-sm text-[#1C1A17] border-2 border-[#1C1A17]/20 py-4 rounded-xl hover:border-[#5C4AE4] hover:text-[#5C4AE4] hover:bg-[#5C4AE4]/5 transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <span>↓</span> Export to PDF
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LoadingDots() {
  return (
    <span className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 bg-current rounded-full inline-block"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </span>
  );
}

function OutputText({
  text,
  contentType,
}: {
  text: string;
  contentType: ContentType;
}) {
  const lines = text.split("\n");
  return (
    <div
      className={`font-['Crimson_Pro'] leading-relaxed text-[#1C1A17] space-y-1 ${
        contentType === "poem" ? "text-lg italic" : "text-base not-italic"
      }`}
    >
      {lines.map((line, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.025 }}
          className={line === "" ? "h-4" : ""}
        >
          {line || "\u00A0"}
        </motion.p>
      ))}
    </div>
  );
}
