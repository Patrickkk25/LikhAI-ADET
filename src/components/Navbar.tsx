import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "The Developer", href: "#developer" },
  { label: "Generator", href: "#generator" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#1C1A17]/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, "#home")}
          className="font-['Fraunces'] text-2xl font-bold text-[#1C1A17] italic tracking-tight hover:text-[#5C4AE4] transition-colors duration-200"
        >
          LikhAI
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="font-['Plus_Jakarta_Sans'] text-sm font-500 text-[#1C1A17]/70 hover:text-[#1C1A17] relative group transition-colors duration-200"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#5C4AE4] group-hover:w-full transition-all duration-300 ease-out" />
            </a>
          ))}
        </div>

        {/* Mobile CTA */}
        <a
          href="#generator"
          onClick={(e) => handleNav(e, "#generator")}
          className="md:hidden font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#5C4AE4] border border-[#5C4AE4] px-4 py-1.5 rounded-full hover:bg-[#5C4AE4] hover:text-white transition-all duration-200"
        >
          Generate
        </a>
      </div>
    </nav>
  );
}
