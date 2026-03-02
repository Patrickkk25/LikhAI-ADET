import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F5F0E8]"
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Animated ink blob background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(92,74,228,0.08) 0%, rgba(92,74,228,0.03) 50%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(92,74,228,0.06) 0%, rgba(92,74,228,0.02) 50%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        {/* Decorative ink strokes */}
        <svg
          className="absolute top-1/4 right-1/4 opacity-10"
          width="300"
          height="300"
          viewBox="0 0 300 300"
        >
          <path
            d="M50,150 C50,80 150,20 250,150 C150,280 50,220 50,150"
            fill="none"
            stroke="#1C1A17"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20 text-center">
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="w-8 h-[1px] bg-[#5C4AE4]" />
          <span className="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-[#5C4AE4] uppercase tracking-[0.2em]">
            Powered by Google Gemini
          </span>
          <div className="w-8 h-[1px] bg-[#5C4AE4]" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-['Fraunces'] font-black italic text-[#1C1A17] leading-[0.92] mb-8"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
        >
          Write{" "}
          <span className="text-[#5C4AE4] not-italic">Anything.</span>
          <br />
          Instantly.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/60 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed"
        >
          LikhAI is your AI-powered creative writing companion. Generate poems,
          essays, and short stories in seconds — no login, no hassle.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <button
            onClick={() => handleScroll("#generator")}
            className="group font-['Plus_Jakarta_Sans'] font-semibold text-base bg-[#1C1A17] text-[#F5F0E8] px-8 py-4 rounded-full hover:bg-[#5C4AE4] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-[#5C4AE4]/30"
          >
            Start Writing
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </button>
          <button
            onClick={() => handleScroll("#about")}
            className="font-['Plus_Jakarta_Sans'] font-medium text-base text-[#1C1A17]/60 hover:text-[#1C1A17] transition-colors duration-200 px-4 py-4"
          >
            Learn more ↓
          </button>
        </motion.div>

        {/* Three content types label strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 flex items-center justify-center gap-6 md:gap-10"
        >
          {["🖊 Poems", "📝 Essays", "📖 Stories"].map((item) => (
            <div
              key={item}
              className="font-['Plus_Jakarta_Sans'] text-sm text-[#1C1A17]/40 font-medium"
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#1C1A17]/0 via-[#1C1A17]/30 to-[#1C1A17]/0 mx-auto" />
      </motion.div>
    </section>
  );
}
