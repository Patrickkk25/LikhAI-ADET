export default function Footer() {
  return (
    <footer className="bg-[#F5F0E8] border-t border-[#1C1A17]/10 py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-['Fraunces'] font-black italic text-[#1C1A17] text-2xl mb-1">
            LikhAI
          </p>
          <p className="font-['Plus_Jakarta_Sans'] text-[#1C1A17]/45 text-sm">
            Your AI-powered creative writing companion.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/35 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500/60 inline-block" />
            No data stored. Your work is yours.
          </p>
          <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/30">
            Powered by Google Gemini · Built with React + TypeScript
          </p>
          <p className="font-['Plus_Jakarta_Sans'] text-xs text-[#1C1A17]/25">
            © 2024 LikhAI
          </p>
        </div>
      </div>
    </footer>
  );
}
