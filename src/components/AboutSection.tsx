import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    icon: "🖊",
    label: "Poem",
    desc: "Sonnets, haiku, free verse, and more",
  },
  {
    icon: "📝",
    label: "Essay",
    desc: "Argumentative, descriptive, analytical",
  },
  {
    icon: "📖",
    label: "Story",
    desc: "Short fiction across any genre",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="bg-[#F5F0E8] py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-6 h-[2px] bg-[#5C4AE4]" />
          <span className="font-['Syne'] text-xs font-bold text-[#5C4AE4] uppercase tracking-[0.2em]">
            About LikhAI
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — Pull quote */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -top-6 -left-4 font-['Fraunces'] text-[10rem] leading-none text-[#5C4AE4]/10 select-none pointer-events-none">
              "
            </div>
            <blockquote className="font-['Fraunces'] italic font-bold text-[#1C1A17] leading-tight relative z-10"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
            >
              Your ideas deserve{" "}
              <span className="text-[#5C4AE4]">brilliant words.</span> LikhAI
              helps you find them.
            </blockquote>

            {/* Rule line */}
            <div className="mt-10 w-16 h-[3px] bg-[#1C1A17]/20" />

            {/* Feature icons */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex flex-col gap-2 p-4 border border-[#1C1A17]/10 rounded-xl hover:border-[#5C4AE4]/30 hover:bg-[#5C4AE4]/5 transition-all duration-200"
                >
                  <span className="text-2xl">{f.icon}</span>
                  <span className="font-['Syne'] text-sm font-bold text-[#1C1A17]">
                    {f.label}
                  </span>
                  <span className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/50 leading-snug">
                    {f.desc}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Description */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-6"
          >
            <h2 className="font-['Syne'] font-bold text-3xl md:text-4xl text-[#1C1A17] leading-tight">
              A smarter way to write for students.
            </h2>

            <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/65 text-lg leading-relaxed">
              LikhAI is a student-focused creative writing assistant built on
              Google's Gemini AI. Whether you need to craft a poignant poem for
              English class, a structured essay for your assignment, or a
              captivating short story for a competition — LikhAI generates it
              instantly from your theme and preferences.
            </p>

            <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/65 text-lg leading-relaxed">
              There's no account to create, no data stored on any server. Your
              creativity stays yours. Just choose your format, describe your
              idea, and let the AI do the heavy lifting.
            </p>

            {/* Highlight chips */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "No login required",
                "Zero data storage",
                "Multilingual output",
                "PDF export",
              ].map((chip) => (
                <span
                  key={chip}
                  className="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-[#1C1A17] bg-[#1C1A17]/8 px-4 py-2 rounded-full border border-[#1C1A17]/10"
                >
                  ✓ {chip}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
