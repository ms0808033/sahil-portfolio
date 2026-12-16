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
        translateX: [-12, 0],
        duration: 320,
        delay: (el, i) => i * 45,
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
        scrolled
          ? 'bg-[#050907]/88 backdrop-blur-xl border-b border-[#a7f3d0]/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Brand Monogram */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg border border-[#34d399]/30 bg-[#0b1510] flex items-center justify-center font-mono-tech text-xs font-semibold text-[#34d399] group-hover:border-[#34d399]/60 group-hover:bg-[#102018] transition-colors">
              MS
            </div>
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold text-[#edf5f0] tracking-tight leading-none">
                Mohd. Sahil
              </span>
              <span className="text-[11px] font-mono-tech text-[#52675c] mt-1 leading-none">
                Full Stack &amp; MIS Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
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

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="mailto:ms0808033@gmail.com"
              className="p-2 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-[#8ca396] hover:text-[#34d399] hover:border-[#34d399]/35 transition-colors"
              aria-label="Email Mohd. Sahil"
              title="ms0808033@gmail.com"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://wa.me/917007986578"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-[#8ca396] hover:text-[#34d399] hover:border-[#34d399]/35 transition-colors"
              aria-label="WhatsApp"
              title="+91 7007986578"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href={hireMeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#10b981] hover:bg-[#34d399] text-[#050907] font-semibold text-[13px] transition-colors duration-200"
            >
              <span>Hire Me</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-[#a7f3d0]/10 bg-[#0a110d] text-[#edf5f0]"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          ref={mobileMenuRef}
          className="md:hidden border-b border-[#a7f3d0]/10 bg-[#070d0a]/98 backdrop-blur-xl"
        >
          <div className="px-5 py-6 space-y-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item block px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#8ca396] hover:text-[#edf5f0] hover:bg-[#101a14] transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 mt-4 border-t border-[#a7f3d0]/10 space-y-2.5">
              <a
                href="mailto:ms0808033@gmail.com"
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm text-[#8ca396] hover:text-[#34d399] hover:bg-[#101a14]"
              >
                <Mail size={16} />
                <span className="font-mono-tech text-xs">ms0808033@gmail.com</span>
              </a>
              <a
                href={hireMeLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mobile-nav-item flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#10b981] text-[#050907] font-semibold text-sm"
              >
                <span>Start a Conversation</span>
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
