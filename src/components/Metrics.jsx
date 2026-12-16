import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const METRICS = [
  {
    target: 12,
    suffix: '+',
    label: 'Bizzomation Modules Built',
    detail: 'IMS, CRM, HR Payroll, Attendance, Recruitment, Chat, Scoring & Finance',
  },
  {
    target: 3,
    suffix: '-Way',
    label: 'Finance Reconciliation Flow',
    detail: 'GST Data × Tally Data × Audit Exception Queue',
  },
  {
    target: 2,
    suffix: ' Platforms',
    label: 'Web + React Native App',
    detail: 'Shared PERN backend serving web dashboards & mobile workspace',
  },
  {
    target: 100,
    suffix: '%',
    label: 'Automated MIS Pipelines',
    detail: 'Apps Script & PostgreSQL workflows replacing manual sheets',
  },
];

const Metrics = () => {
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          animate(el.querySelectorAll('.metric-cell'), {
            opacity: [0, 1],
            translateY: [18, 0],
            duration: 600,
            delay: stagger(80),
            ease: 'outExpo',
          });

          const counters = el.querySelectorAll('.metric-number');
          counters.forEach((node) => {
            const target = Number(node.dataset.target || 0);
            const obj = { val: 0 };
            animate(obj, {
              val: target,
              duration: 1100,
              ease: 'outExpo',
              onUpdate: () => {
                node.textContent = String(Math.round(obj.val));
              },
            });
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metrics" ref={sectionRef} className="py-16 md:py-20 px-5 sm:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#a7f3d0]/12 rounded-xl bg-[#0a110d] divide-y sm:divide-y-0 sm:divide-x divide-[#a7f3d0]/10 overflow-hidden">
          {METRICS.map((item) => (
            <div key={item.label} className="metric-cell opacity-0 p-6 sm:p-7">
              <div className="flex items-baseline gap-0.5 mb-2">
                <span
                  className="metric-number text-3xl sm:text-4xl font-bold text-[#edf5f0] tabular-nums"
                  data-target={item.target}
                >
                  0
                </span>
                {item.suffix && (
                  <span className="text-2xl sm:text-3xl font-bold text-[#34d399]">
                    {item.suffix}
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-[#edf5f0] mb-1">{item.label}</p>
              <p className="text-xs text-[#52675c] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
