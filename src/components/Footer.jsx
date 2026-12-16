import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#a7f3d0]/10 bg-[#040705] relative z-10 pb-14 2xl:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 pb-8 border-b border-[#a7f3d0]/8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md border border-[#34d399]/30 bg-[#0b1510] flex items-center justify-center font-mono-tech text-xs font-semibold text-[#34d399]">
              MS
            </div>
            <div>
              <p className="text-sm font-semibold text-[#edf5f0]">Mohd. Sahil</p>
              <p className="text-xs font-mono-tech text-[#52675c]">
                Full Stack Developer &amp; MIS Executive
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2.5">
            {[
              { label: 'Bizzomation', href: '#bizzomation' },
              { label: 'Work', href: '#projects' },
              { label: 'Architecture', href: '#stack' },
              { label: 'About', href: '#about' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-mono-tech text-[#8ca396] hover:text-[#34d399] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#a7f3d0]/12 bg-[#0a110d] hover:border-[#34d399]/35 text-xs font-mono-tech text-[#8ca396] hover:text-[#34d399] transition-colors cursor-pointer"
          >
            <ArrowUp size={13} />
            <span>Back to top</span>
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-tech text-[#52675c]">
          <span>© {currentYear} Mohd. Sahil. Engineered with React, Tailwind &amp; Anime.js.</span>
          <span className="inline-flex items-center gap-2 text-[#8ca396]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
            Bizzomation · Finance &amp; Ops Suite
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
