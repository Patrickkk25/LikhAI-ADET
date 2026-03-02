import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function DeveloperSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="developer"
      className="bg-[#1C1A17] py-32 px-6 lg:px-12 relative overflow-hidden"
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Decorative large letter */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 font-['Fraunces'] font-black italic text-[#F5F0E8]/[0.03] select-none pointer-events-none leading-none"
        style={{ fontSize: "clamp(10rem, 25vw, 20rem)" }}
      >
        D
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-6 h-[2px] bg-[#5C4AE4]" />
          <span className="font-['Syne'] text-xs font-bold text-[#5C4AE4] uppercase tracking-[0.2em]">
            The Developer
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left — Avatar area (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col items-start gap-6"
          >
            {/* Avatar */}
            <div className="relative">
              <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden border-2 border-[#5C4AE4]/40 shadow-2xl shadow-[#5C4AE4]/10">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80"
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-[#5C4AE4] rounded-full flex items-center justify-center text-white text-sm font-bold">
                AI
              </div>
            </div>

            {/* Rule line */}
            <div className="w-12 h-[2px] bg-[#5C4AE4]/50" />

            {/* Contributor line */}
            <div className="font-['Plus_Jakarta_Sans'] text-xs text-[#F5F0E8]/40 uppercase tracking-[0.2em] font-semibold">
              Contributor · Student Developer
            </div>
          </motion.div>

          {/* Right — Bio content (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-3 space-y-6"
          >
            <div>
              <h2
                className="font-['Fraunces'] font-black italic text-[#F5F0E8] leading-tight mb-2"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                A student builder
                <br />
                <span className="text-[#5C4AE4]">with a vision.</span>
              </h2>
            </div>

            <p className="font-['Plus_Jakarta_Sans'] text-[#F5F0E8]/60 text-base md:text-lg leading-relaxed">
              LikhAI was built by a passionate student developer who believes
              that every student deserves access to creative writing tools
              powered by cutting-edge AI. This project is a personal exploration
              of human creativity and machine intelligence working together
              harmoniously.
            </p>

            <p className="font-['Plus_Jakarta_Sans'] text-[#F5F0E8]/60 text-base md:text-lg leading-relaxed">
              Built with React, TypeScript, and Google's Gemini API, LikhAI
              represents the intersection of modern web development and
              accessible AI tooling — designed for students, by a student.
            </p>

            {/* Tech stack chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["React", "TypeScript", "Gemini API", "Vite", "Tailwind CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="font-['Plus_Jakarta_Sans'] text-xs font-semibold text-[#F5F0E8]/70 border border-[#F5F0E8]/15 px-4 py-2 rounded-full hover:border-[#5C4AE4]/50 hover:text-[#5C4AE4] transition-all duration-200"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
