import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ChevronDown, ArrowUpRight, Layers, Cpu, CheckSquare, BarChart3 } from 'lucide-react';

const PROJECTS = [
  {
    id: 'bizzomation',
    index: '01',
    title: 'Bizzomation (Web + Mobile App)',
    subtitle: 'Full-Stack Business Automation Suite & React Native Companion App',
    stack: ['React', 'React Native', 'Node.js', 'Express', 'PostgreSQL'],
    icon: Layers,
    summary:
      'End-to-end enterprise operations, people, communication, and finance platform with a React Native mobile app. Includes IMS, CRM, HR & Payroll, Attendance, Recruitment, Training, Calendar, In-House Chat, Employee Scoring, Task Modules, and the GST vs Tally Finance Module.',
    problem:
      'Teams relied on disconnected spreadsheets for inventory, CRM, HR payroll, attendance, and GSTR-2B vs Tally reconciliation—with no unified mobile workspace or live employee performance visibility.',
    architecture:
      'Unified PostgreSQL schema powering Express REST APIs, a React web console, and a React Native mobile app for daily attendance, in-house chat, calendar sync, task modules, KPI scoring, and SQL-backed GST vs Tally auditing.',
    jumpTo: '#bizzomation',
  },
  {
    id: 'training-module',
    index: '02',
    title: 'Enterprise Training Module',
    subtitle: 'Structured Onboarding, Progress Telemetry & Assessment System',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    icon: Cpu,
    summary:
      'Role-based web application built on the PERN stack to standardize employee onboarding, track curriculum completion, and verify operational readiness across teams.',
    problem:
      'Training materials lived across scattered folders with zero visibility into team completion rates or role-specific compliance.',
    architecture:
      'Modular course & assessment schema in PostgreSQL, server-validated progress checkpoints in Node/Express, and a clean trainee + supervisor tracking UI.',
  },
  {
    id: 'management-dashboards',
    index: '03',
    title: 'Management & MD Dashboards',
    subtitle: 'Real-Time Attendance Marking & Executive Task Accountability',
    stack: ['React', 'Tailwind CSS', 'PostgreSQL', 'REST APIs'],
    icon: BarChart3,
    summary:
      'Dedicated operational consoles for staff attendance marking, daily task execution, and high-level MD visibility into departmental throughput.',
    problem:
      'Leadership lacked a single real-time view of daily attendance exceptions, overdue tasks, and team workload distribution.',
    architecture:
      'Aggregated SQL summary views feeding responsive React KPI tables, exception filters, and low-latency state updates tailored for daily executive check-ins.',
  },
  {
    id: 'internal-mis',
    index: '04',
    title: 'Internal MIS & Flow Systems',
    subtitle: 'Checklist MIS & Automated Workflow Escalation Pipelines',
    stack: ['Google Apps Script', 'React', 'Data Management', 'Sheets API'],
    icon: CheckSquare,
    summary:
      'Standardized Checklist MIS and Flow Management System automating recurring operational checklists, SLA tracking, and scheduled management summaries.',
    problem:
      'High-frequency operational checklists relied on manual follow-ups and error-prone copy-paste reporting.',
    architecture:
      'Event-driven Google Apps Script triggers paired with structured master registers and React reporting views for zero-touch MIS digests.',
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const hasRevealed = useRef(false);
  const [expandedId, setExpandedId] = useState('bizzomation');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true;
          animate(el.querySelectorAll('.proj-card'), {
            opacity: [0, 1],
            translateY: [22, 0],
            duration: 650,
            delay: stagger(90),
            ease: 'outExpo',
          });
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="section-rule mb-16 sm:mb-24" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono-tech tracking-[0.2em] text-[#34d399] uppercase">
                02 / Selected Work
              </span>
              <span className="h-[1px] w-10 bg-[#34d399]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#edf5f0]">
              Systems shipped in{' '}
              <span className="font-serif-accent italic font-normal text-[#a7f3d0]">
                production.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#8ca396] max-w-md">
            Each project is built around clear data models, maintainable UI components, and
            measurable reductions in manual operational effort.
          </p>
        </div>

        {/* Architectural Project Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {PROJECTS.map((project) => {
            const Icon = project.icon;
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className="proj-card opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] hover:border-[#34d399]/30 transition-colors duration-300 flex flex-col justify-between p-5 sm:p-6 lg:p-7"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg border border-[#34d399]/25 bg-[#0b1812] flex items-center justify-center text-[#34d399]">
                        <Icon size={17} />
                      </div>
                      <span className="text-xs font-mono-tech text-[#52675c]">
                        PROJECT {project.index}
                      </span>
                    </div>

                    {project.jumpTo && (
                      <a
                        href={project.jumpTo}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#34d399]/30 bg-[#0b1912] text-[11px] font-mono-tech text-[#34d399] hover:bg-[#10b981] hover:text-[#050907] transition-colors"
                      >
                        <span>Inspect Suite &amp; Finance</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#edf5f0] mb-1.5">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono-tech text-[#34d399]/90 mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-[#8ca396] leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  {/* Expandable Engineering Spec */}
                  <div className="border-t border-[#a7f3d0]/10 pt-3.5 mb-5">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className="w-full py-1.5 flex items-center justify-between text-xs font-mono-tech text-[#a7f3d0] hover:text-[#34d399] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide architecture spec' : 'Inspect architecture spec'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-3 rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-4 text-xs leading-relaxed">
                        <div>
                          <span className="block font-mono-tech text-[10px] uppercase text-[#52675c] mb-1">
                            Problem
                          </span>
                          <p className="text-[#8ca396]">{project.problem}</p>
                        </div>
                        <div>
                          <span className="block font-mono-tech text-[10px] uppercase text-[#34d399] mb-1">
                            Implementation
                          </span>
                          <p className="text-[#edf5f0]/90">{project.architecture}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded border border-[#a7f3d0]/10 bg-[#070d0a] text-[11px] font-mono-tech text-[#8ca396]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
