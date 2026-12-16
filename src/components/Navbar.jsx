import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { animate } from 'animejs';

const NAV_LINKS = [
  { name: 'Bizzomation', href: '#bizzomation', id: 'bizzomation' },
  { name: 'Work', href: '#projects', id: 'projects' },
  { name: 'Architecture', href: '#stack', id: 'stack' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      let found = '';
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.getBoundingClientRect().top <= 160) {
          found = NAV_LINKS[i].id;
          break;
        }
      }
      setActiveSection(found);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen && mobileMenuRef.current) {
      animate(mobileMenuRef.current.querySelectorAll('.mobile-nav-item'), {
        opacity: [0, 1],
        translateY: [-8, 0],
        duration: 280,
        delay: (el, i) => i * 40,
        ease: 'outExpo',
      });
    }
  }, [isOpen]);

  const whatsappMessage =
    "Hi Mohd. Sahil, I reviewed your portfolio and would like to discuss a Full Stack / MIS engineering role or project.";
  const hireMeLink = `https://wa.me/917007986578?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? 'bg-[#050907]/92 backdrop-blur-xl border-b border-[#a7f3d0]/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px]">
          {/* Brand Monogram */}
          <a href="#top" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-[#34d399]/30 bg-[#0b1510] flex items-center justify-center font-mono-tech text-xs font-semibold text-[#34d399] group-hover:border-[#34d399]/60 group-hover:bg-[#102018] transition-colors shrink-0">
              MS
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-[15px] font-semibold text-[#edf5f0] tracking-tight leading-none truncate">
                Mohd. Sahil
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono-tech text-[#52675c] mt-1 leading-none truncate">
                Full Stack &amp; MIS Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation (lg+ so tablet stays uncluttered) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-md text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#edf5f0] bg-[#101a14]'
                      : 'text-[#8ca396] hover:text-[#edf5f0] hover:bg-[#0f1a14]/60'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-[#34d399] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop & Tablet Actions */}
          <div className="flex items-center gap-2">
            <a
              href="mailto:ms0808033@gmail.com"
              className="hidden sm:inline-flex p-2 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-[#8ca396] hover:text-[#34d399] hover:border-[#34d399]/35 transition-colors"
              aria-label="Email Mohd. Sahil"
              title="ms0808033@gmail.com"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://wa.me/917007986578"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex p-2 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-[#8ca396] hover:text-[#34d399] hover:border-[#34d399]/35 transition-colors"
              aria-label="WhatsApp"
              title="+91 7007986578"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href={hireMeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#10b981] hover:bg-[#34d399] text-[#050907] font-semibold text-xs sm:text-[13px] transition-colors duration-200"
            >
              <span>Hire Me</span>
              <ArrowUpRight size={14} />
            </a>

            {/* Mobile & Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-[#a7f3d0]/12 bg-[#0a110d] text-[#edf5f0] hover:border-[#34d399]/35 transition-colors cursor-pointer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {isOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden border-b border-[#a7f3d0]/12 bg-[#070d0a]/98 backdrop-blur-xl"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`mobile-nav-item flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#101c15] text-[#34d399] border border-[#34d399]/25'
                        : 'text-[#8ca396] hover:text-[#edf5f0] hover:bg-[#101a14] border border-transparent'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-[11px] font-mono-tech text-[#52675c]">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-[#a7f3d0]/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="mailto:ms0808033@gmail.com"
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-2.5 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-sm text-[#8ca396] hover:text-[#34d399]"
              >
                <Mail size={16} className="text-[#34d399]" />
                <span className="font-mono-tech text-xs truncate">ms0808033@gmail.com</span>
              </a>
              <a
                href={hireMeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#10b981] text-[#050907] font-semibold text-sm"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
