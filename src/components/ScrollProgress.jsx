import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { ArrowUp } from 'lucide-react';

const SECTIONS = [
  { id: 'top', label: 'Overview', index: '00' },
  { id: 'bizzomation', label: 'Bizzomation', index: '01' },
  { id: 'projects', label: 'Work', index: '02' },
  { id: 'stack', label: 'Architecture', index: '03' },
  { id: 'about', label: 'Background', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

const ScrollProgress = () => {
  const barRef = useRef(null);
  const railDotRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('top');
  const [showMobilePill, setShowMobilePill] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
      setProgress(Math.round(ratio * 100));
      setShowMobilePill(scrollTop > 260);

      let current = 'top';
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.38) {
            current = SECTIONS[i].id;
            break;
          }
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);
    if (railDotRef.current && activeIndex >= 0) {
      animate(railDotRef.current, {
        translateY: activeIndex * 32,
        duration: 380,
        ease: 'outExpo',
      });
    }
  }, [activeId]);

  const scrollTo = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeSection = SECTIONS.find((s) => s.id === activeId) || SECTIONS[0];

  return (
    <>
      {/* Top 2px precision scroll indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[80] bg-[#0a110d]/80 pointer-events-none">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#059669] via-[#10b981] to-[#34d399]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop Right-Edge Section Scroll Rail */}
      <aside
        aria-label="Section scroll rail"
        className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-[60] flex-col items-end gap-3 select-none"
      >
        <div className="px-2 py-1 rounded border border-[#a7f3d0]/10 bg-[#0a110d]/90 backdrop-blur-md text-[10px] font-mono-tech text-[#34d399] tabular-nums">
          {String(progress).padStart(2, '0')}%
        </div>

        <div className="relative flex flex-col">
          <div
            ref={railDotRef}
            className="absolute right-0 top-[11px] w-[14px] h-[2px] bg-[#34d399] rounded-full pointer-events-none"
          />

          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className="group relative h-8 flex items-center justify-end gap-2.5 pr-5 text-right cursor-pointer"
              >
                <span
                  className={`text-[11px] font-mono-tech transition-all duration-200 ${
                    isActive
                      ? 'text-[#edf5f0] opacity-100 translate-x-0'
                      : 'text-[#8ca396] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                  }`}
                >
                  {sec.index} · {sec.label}
                </span>
                <span
                  className={`h-[1px] transition-all duration-200 ${
                    isActive
                      ? 'w-3 bg-transparent'
                      : 'w-2 bg-[#52675c]/50 group-hover:w-3 group-hover:bg-[#8ca396]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile & Tablet Compact Scroll Telemetry Pill */}
      <div
        className={`2xl:hidden fixed bottom-4 right-4 z-[60] transition-all duration-300 ${
          showMobilePill
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => scrollTo('top')}
          aria-label="Scroll back to top"
          className="flex items-center gap-2 px-3 py-2 rounded-full border border-[#34d399]/30 bg-[#070d0a]/92 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.6)] text-[11px] font-mono-tech text-[#edf5f0] active:scale-95 transition-transform cursor-pointer"
        >
          <span className="text-[#34d399] tabular-nums">{String(progress).padStart(2, '0')}%</span>
          <span className="text-[#52675c]">·</span>
          <span className="hidden sm:inline text-[#8ca396]">{activeSection.label}</span>
          <ArrowUp size={13} className="text-[#34d399]" />
        </button>
      </div>
    </>
  );
};

export default ScrollProgress;
