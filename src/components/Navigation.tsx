import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export interface NavItem {
  name: string;
  href: string;
  targetId: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'ABOUT', href: '#about', targetId: 'about' },
  { name: 'EXPERIENCE', href: '#experience', targetId: 'experience' },
  { name: 'WORKS', href: '#selected-works', targetId: 'selected-works' },
  { name: 'TECH STACK', href: '#tech-stack', targetId: 'tech-stack' },
  { name: 'CONTACT', href: '#contact', targetId: 'contact' },
];

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  // Track active section and scroll state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sectionIds = ['hero', 'about', 'experience', 'selected-works', 'tech-stack', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  return (
    <>
      {/* Floating Hanging Pill Navbar (Desktop & Tablet) */}
      <header
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4"
      >
        <nav
          aria-label="Main Navigation"
          className="pointer-events-auto transition-all duration-300 transform"
          style={{
            transform: isScrolled ? 'translateY(12px)' : 'translateY(0)',
          }}
        >
          {/* Main Desktop Bar */}
          <div
            className={`hidden md:flex items-center gap-6 lg:gap-8 px-8 py-3.5 border transition-all duration-300 shadow-2xl ${
              isScrolled
                ? 'rounded-full bg-black/85 backdrop-blur-xl border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.8)]'
                : 'rounded-b-[2rem] bg-black border-x border-b border-t-0 border-white/10'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.targetId;
              const isHovered = hoveredNav === item.name;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.targetId)}
                  onMouseEnter={() => setHoveredNav(item.name)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className="relative py-1 text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-200 cursor-pointer select-none"
                  style={{
                    color: isActive || isHovered ? '#ffe286' : 'rgba(225, 224, 204, 0.75)',
                    fontWeight: isActive ? 600 : 400,
                  }}
                >
                  <span>{item.name}</span>

                  {/* Active / Hover indicator dot */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#ffe286] rounded-full shadow-[0_0_8px_#ffe286]"
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile Hamburger Header Pill */}
          <div className="md:hidden flex items-center justify-between gap-3 px-5 py-2.5 rounded-full bg-black/90 backdrop-blur-xl border border-white/15 shadow-2xl mt-3">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, 'hero')}
              className="text-[11px] font-slackey tracking-wider text-[#ffe286] uppercase"
            >
              JOY.DESIGN
            </a>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-full text-[#E1E0CC] hover:text-[#ffe286] hover:bg-white/5 transition-colors focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Navigation Modal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/90 backdrop-blur-2xl flex flex-col justify-center items-center px-6 md:hidden"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm bg-[#121212] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-3"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-2">
                <span className="text-xs uppercase tracking-[0.2em] font-mono text-[#ffe286]">
                  Navigation Menu
                </span>
                <span className="text-[10px] text-gray-500 font-mono">PORTFOLIO</span>
              </div>

              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.targetId;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.targetId)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs uppercase tracking-[0.2em] transition-all ${
                      isActive
                        ? 'bg-[#ffe286]/10 text-[#ffe286] font-semibold border border-[#ffe286]/30'
                        : 'text-[#E1E0CC]/80 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ffe286]" />}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
