import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import myPhoto from '../assets/my-photo.jpeg';

const TIMELINE = [
  {
    role: 'Full Stack & Mobile Developer',
    scope: 'Bizzomation Web Suite, React Native App & Corporate Dashboards',
    period: 'June 2025 – Present',
  },
  {
    role: 'MIS Executive',
    scope: 'IMS, CRM, HR Payroll, GST/Tally Reconciliation & Checklist Pipelines',
    period: 'June 2025 – Present',
  },
];

const DISCIPLINES = [
  'PERN Stack Architecture',
  'React Native Mobile Apps',
  'GST & Tally Reconciliation',
  'IMS, CRM & HR Payroll',
  'In-House Chat & Scoring',
  'Google Apps Script',
  'PostgreSQL Data Modeling',
  'Advanced Excel & Sheets',
];

const About = () => {
  const sectionRef = useRef(null);
  const hasRevealed = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true;
          animate(el.querySelectorAll('.about-reveal'), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 650,
            delay: stagger(90),
            ease: 'outExpo',
          });
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="section-rule mb-16 sm:mb-24" />

      <div className="max-w-6xl mx-auto">
        <div className="about-reveal opacity-0 flex items-center gap-3 mb-8 sm:mb-12">
          <span className="text-xs font-mono-tech tracking-[0.2em] text-[#34d399] uppercase">
            04 / Background
          </span>
          <span className="h-[1px] w-10 bg-[#34d399]/40" />
        </div>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Portrait Column — constrained cleanly on mobile, side-by-side on tablet+ */}
          <div className="about-reveal opacity-0 md:col-span-5 lg:col-span-4 max-w-[320px] sm:max-w-[340px] md:max-w-none mx-auto md:mx-0 w-full">
            <div className="rounded-xl border border-[#a7f3d0]/14 bg-[#0a110d] p-2.5 sm:p-3">
              <div className="relative rounded-lg overflow-hidden bg-[#060b08]">
                <img
                  src={myPhoto}
                  alt="Mohd. Sahil"
                  className="w-full aspect-[4/5] object-cover grayscale-[20%] contrast-[1.04] hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050907]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-base font-bold text-[#edf5f0]">Mohd. Sahil</p>
                    <p className="text-xs font-mono-tech text-[#34d399]">
                      Full Stack Dev &amp; MIS Executive
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded border border-[#a7f3d0]/15 bg-[#050907]/80 text-[10px] font-mono-tech text-[#8ca396]">
                    INDIA
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative & Timeline Column */}
          <div className="md:col-span-7 lg:col-span-8 space-y-5 sm:space-y-6">
            <div className="about-reveal opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-5 sm:p-7 lg:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#edf5f0] mb-4">
                Where backend accounting truth meets{' '}
                <span className="font-serif-accent italic font-normal text-[#34d399]">
                  clean interface craft.
                </span>
              </h2>
              <p className="text-[15px] text-[#8ca396] leading-relaxed mb-4">
                Working simultaneously as a <span className="text-[#edf5f0]">Full Stack Developer</span> and{' '}
                <span className="text-[#edf5f0]">MIS Executive</span> gave me a perspective most UI
                engineers never get: I see exactly where spreadsheets break, why Tally books drift
                from GST portal returns, and how decision-makers actually read operational metrics.
              </p>
              <p className="text-sm text-[#8ca396] leading-relaxed">
                Across React, <span className="text-[#edf5f0]">React Native</span>, Node.js,
                PostgreSQL, and Google Apps Script, I design software like{' '}
                <span className="text-[#a7f3d0]">Bizzomation</span>—bringing together IMS, CRM, HR
                Payroll, Attendance, Recruitment, Training, Calendar, In-House Chat, Employee Scoring,
                and GST vs Tally reconciliation into one dependable ecosystem.
              </p>
            </div>

            {/* Experience & Disciplines */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
              <div className="about-reveal opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-6">
                <span className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#52675c] mb-5">
                  Experience &amp; Roles
                </span>
                <div className="space-y-5">
                  {TIMELINE.map((item) => (
                    <div
                      key={item.role}
                      className="relative pl-4 border-l border-[#34d399]/30"
                    >
                      <span className="absolute -left-[4px] top-1.5 w-2 h-2 rounded-full bg-[#34d399]" />
                      <h3 className="text-sm font-semibold text-[#edf5f0]">{item.role}</h3>
                      <p className="text-xs text-[#8ca396] mt-0.5">{item.scope}</p>
                      <span className="inline-block text-[11px] font-mono-tech text-[#52675c] mt-1">
                        {item.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="about-reveal opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-6">
                <span className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#52675c] mb-5">
                  Core Capabilities
                </span>
                <div className="flex flex-wrap gap-2">
                  {DISCIPLINES.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1.5 rounded-md border border-[#a7f3d0]/10 bg-[#060b08] text-xs text-[#8ca396] hover:text-[#edf5f0] hover:border-[#34d399]/30 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
