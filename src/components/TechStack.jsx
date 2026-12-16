import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import {
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiGoogle,
} from 'react-icons/si';
import { FileSpreadsheet, GitCompare, Smartphone } from 'lucide-react';

const STACK_LAYERS = [
  {
    code: 'LAYER 01',
    title: 'Frontend & Mobile Systems',
    description:
      'Web interfaces and cross-platform React Native mobile apps engineered for data-heavy operational tables, in-house chat, and executive dashboards.',
    items: [
      { name: 'React.js', role: 'Web Architecture', icon: SiReact },
      { name: 'React Native', role: 'Mobile App (Bizzomation)', icon: Smartphone },
      { name: 'JavaScript (ES2024)', role: 'Application Logic', icon: SiJavascript },
      { name: 'Tailwind CSS', role: 'Design System & Layout', icon: SiTailwindcss },
      { name: 'Anime.js', role: 'Choreographed Motion', icon: GitCompare },
    ],
  },
  {
    code: 'LAYER 02',
    title: 'Backend & Relational Data',
    description:
      'Structured SQL schemas, multi-table reconciliation joins, RESTful services, and clean API boundaries for enterprise workflows.',
    items: [
      { name: 'Node.js', role: 'Server Runtime', icon: SiNodedotjs },
      { name: 'Express.js', role: 'API & Middleware', icon: SiExpress },
      { name: 'PostgreSQL', role: 'Relational & Audit Data', icon: SiPostgresql },
    ],
  },
  {
    code: 'LAYER 03',
    title: 'MIS, Finance & Automation',
    description:
      'Bridging accounting books and operational sheets—automating GST/Tally ingestion, exception queues, and recurring executive reporting.',
    items: [
      { name: 'Google Apps Script', role: 'Workflow Triggers', icon: SiGoogle },
      { name: 'GST & Tally Pipelines', role: 'GSTR-2B vs Books', icon: FileSpreadsheet },
      { name: 'Advanced Excel / Sheets', role: 'MIS & Data Modeling', icon: FileSpreadsheet },
    ],
  },
];

const TechStack = () => {
  const sectionRef = useRef(null);
  const hasRevealed = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true;
          animate(el.querySelectorAll('.stack-col'), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 650,
            delay: stagger(100),
            ease: 'outExpo',
          });
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stack" ref={sectionRef} className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="section-rule mb-16 sm:mb-24" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono-tech tracking-[0.2em] text-[#34d399] uppercase">
                03 / Technical Architecture
              </span>
              <span className="h-[1px] w-10 bg-[#34d399]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#edf5f0]">
              Tools chosen for{' '}
              <span className="font-serif-accent italic font-normal text-[#a7f3d0]">
                longevity &amp; speed.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#8ca396] max-w-md">
            Full-stack PERN proficiency paired directly with MIS and financial reconciliation domain
            expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {STACK_LAYERS.map((layer, idx) => (
            <div
              key={layer.code}
              className={`stack-col opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-5 sm:p-6 flex flex-col justify-between hover:border-[#34d399]/30 transition-colors ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <span className="block text-[11px] font-mono-tech text-[#34d399] tracking-wider mb-2">
                  {layer.code}
                </span>
                <h3 className="text-lg font-bold text-[#edf5f0] mb-2.5">{layer.title}</h3>
                <p className="text-xs text-[#8ca396] leading-relaxed mb-6">{layer.description}</p>
              </div>

              <div
                className={`grid gap-2.5 ${
                  idx === 2 ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-1' : 'grid-cols-1'
                }`}
              >
                {layer.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border border-[#a7f3d0]/10 bg-[#060b08]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon size={15} className="text-[#34d399] shrink-0" />
                        <span className="text-xs font-medium text-[#edf5f0] truncate">{item.name}</span>
                      </div>
                      <span className="text-[11px] font-mono-tech text-[#52675c] shrink-0">
                        {item.role}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
