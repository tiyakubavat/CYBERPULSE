import { useState, useEffect } from "react";
import { Shield, Menu, X, Award } from "lucide-react";

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Live Demo" },
    { id: "model", label: "Model" },
    { id: "threats", label: "Threats" }
  ];

  // Scroll detection for navbar background change and scroll spy
  useEffect(() => {
    const handleScroll = () => {
      // Background scroll check
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll spy logic
      const scrollPosition = window.scrollY + 120; // offset for nav height

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
      scrolled 
        ? "bg-[#020205]/95 border-white/[0.05] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.6)] py-3" 
        : "bg-transparent border-transparent py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-1.5 rounded bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.3)] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all">
            <Award className="w-4 h-4" />
          </div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-sans">
            CyberPulse
          </span>
        </div>

        {/* DESKTOP / TABLET NAV */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 bg-[#050510]/80 rounded-full border border-white/[0.08] backdrop-blur-md shadow-inner">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                activeSection === item.id
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                  : "text-gray-400 hover:text-gray-100 hover:bg-white/[0.04]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-white bg-[#030308] border border-white/[0.05] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[60px] left-0 w-full bg-[#020205]/95 backdrop-blur-lg border-b border-white/[0.05] py-6 px-6 shadow-2xl flex flex-col gap-3 max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`py-2 text-left font-mono font-bold text-xs uppercase tracking-widest ${
                activeSection === item.id ? "text-cyan-400 border-l-2 border-cyan-400 pl-3" : "text-gray-400 hover:text-white pl-3"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
