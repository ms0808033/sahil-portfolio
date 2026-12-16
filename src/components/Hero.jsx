import React, { useEffect, useRef } from 'react';
import { createTimeline, createScope, stagger, svg } from 'animejs';
import { ArrowDownRight, ArrowRight, Terminal, Database, FileSpreadsheet } from 'lucide-react';

const Hero = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const scope = createScope({ root: rootRef }).add(() => {
      const tl = createTimeline({
        defaults: {
          ease: 'outExpo',
          duration: 750,
        },
      });

      tl.add('.hero-eyebrow', {
        opacity: [0, 1],
        translateY: [14, 0],
      })
        .add(
          '.hero-line',
          {
            opacity: [0, 1],
            translateY: [28, 0],
            delay: stagger(90),
          },
          '-=500'
        )
        .add(
          '.hero-copy',
          {
            opacity: [0, 1],
            translateY: [16, 0],
          },
          '-=480'
        )
        .add(
          '.hero-cta',
          {
            opacity: [0, 1],
            translateY: [14, 0],
            delay: stagger(70),
          },
          '-=520'
        )
        .add(
          '.hero-meta-cell',
          {
            opacity: [0, 1],
            translateY: [12, 0],
            delay: stagger(65),
          },
          '-=480'
        )
        .add(
          '.hero-panel',
          {
            opacity: [0, 1],
            translateY: [20, 0],
          },
          '-=620'
        )
        .add(
          svg.createDrawable('.pipeline-wire'),
          {
            draw: ['0 0', '0 1'],
            duration: 950,
            delay: stagger(140),
            ease: 'inOutQuad',
          },
          '-=400'
        );
    });

    return () => scope.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle architectural grid masked cleanly at edges */}
      <div
        className="absolute inset-0 engineering-grid pointer-events-none opacity-65"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 35%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 50% 35%, #000 35%, transparent 100%)',
        }}
      />

      {/* Deep forest ambient radial light — restrained, never neon */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-[#10b981]/[0.06] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="hero-eyebrow opacity-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[#a7f3d0]/12 bg-[#0a110d] mb-5 sm:mb-7 max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#8ca396] truncate">
                Full Stack Developer &amp; MIS Executive · India
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[32px] sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.08] sm:leading-[1.06] text-[#edf5f0] mb-5 sm:mb-6">
              <span className="block overflow-hidden">
                <span className="hero-line opacity-0 block">Engineering interfaces</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line opacity-0 block">&amp; business systems for</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line opacity-0 block">
                  <span className="font-serif-accent italic font-normal text-[#34d399] tracking-normal text-[1.08em]">
                    operational clarity.
                  </span>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="hero-copy opacity-0 max-w-xl text-[15px] sm:text-base text-[#8ca396] leading-relaxed mb-8">
              I&apos;m <span className="text-[#edf5f0] font-medium">Mohd. Sahil</span> — Full Stack
              Developer &amp; MIS Executive. I build PERN-stack web suites and{' '}
              <span className="text-[#34d399]">React Native</span> mobile apps, including{' '}
              <span className="text-[#a7f3d0]">Bizzomation</span> (IMS, CRM, HR Payroll, Attendance,
              In-House Chat, Employee Scoring &amp; GST vs Tally Finance).
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 sm:gap-3.5 mb-9 sm:mb-12">
              <a
                href="#bizzomation"
                className="hero-cta opacity-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-lg bg-[#10b981] hover:bg-[#34d399] text-[#050907] font-semibold text-sm transition-colors duration-200"
              >
                <span>Inspect Bizzomation</span>
                <ArrowDownRight size={16} />
              </a>
              <a
                href="#projects"
                className="hero-cta opacity-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-lg border border-[#a7f3d0]/14 bg-[#0a110d] hover:bg-[#101a14] hover:border-[#34d399]/35 text-[#edf5f0] font-medium text-sm transition-colors duration-200"
              >
                <span>Selected Work</span>
                <ArrowRight size={15} className="text-[#8ca396]" />
              </a>
            </div>

            {/* Compact Spec Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#a7f3d0]/10 rounded-xl bg-[#0a110d]/85 divide-y sm:divide-y-0 sm:divide-x divide-[#a7f3d0]/10">
              <div className="hero-meta-cell opacity-0 p-4">
                <span className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#52675c] mb-1">
                  Core Stack
                </span>
                <span className="text-[13px] font-medium text-[#edf5f0]">
                  React · React Native · PERN
                </span>
              </div>
              <div className="hero-meta-cell opacity-0 p-4">
                <span className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#52675c] mb-1">
                  Finance &amp; MIS
                </span>
                <span className="text-[13px] font-medium text-[#edf5f0]">
                  GST · Tally · Apps Script
                </span>
              </div>
              <div className="hero-meta-cell opacity-0 p-4">
                <span className="block text-[10px] font-mono-tech uppercase tracking-wider text-[#52675c] mb-1">
                  Active Tenure
                </span>
                <span className="text-[13px] font-medium text-[#34d399]">
                  June 2025 – Present
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Architecture & Reconciliation Preview Card */}
          <div className="lg:col-span-5">
            <div className="hero-panel opacity-0 rounded-xl border border-[#a7f3d0]/14 bg-[#0a110d] shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#a7f3d0]/10 bg-[#080e0b]">
                <div className="flex items-center gap-2">
                  <Terminal size={13} className="text-[#34d399]" />
                  <span className="text-[11px] font-mono-tech text-[#8ca396]">
                    bizzomation / finance-pipeline
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#064e3b]/60 border border-[#34d399]/25 text-[10px] font-mono-tech text-[#34d399]">
                  PERN + MIS
                </span>
              </div>

              {/* SVG Pipeline Diagram Animated via Anime.js */}
              <div className="p-4 sm:p-6">
                <div className="relative rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-3.5 sm:p-4 mb-4">
                  <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#52675c] mb-3">
                    <span>INGESTION &amp; MATCHING FLOW</span>
                    <span className="text-[#34d399]">3-WAY SYNC</span>
                  </div>

                  {/* Nodes + SVG Connectors */}
                  <div className="relative">
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-7">
                      <div className="rounded-md border border-[#a7f3d0]/12 bg-[#0b1410] p-2.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#a7f3d0] mb-0.5">
                          <FileSpreadsheet size={12} className="text-[#34d399] shrink-0" />
                          <span>GST Data</span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-[#52675c]">GSTR-1 / 2B / 3B</p>
                      </div>
                      <div className="rounded-md border border-[#a7f3d0]/12 bg-[#0b1410] p-2.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-[#a7f3d0] mb-0.5">
                          <Database size={12} className="text-[#34d399] shrink-0" />
                          <span>Tally Data</span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-[#52675c]">Ledgers &amp; Vouchers</p>
                      </div>
                    </div>

                    {/* SVG Drawable Connector Wires */}
                    <svg
                      viewBox="0 0 320 44"
                      className="w-full h-11 -mt-6 mb-1 overflow-visible"
                      aria-hidden="true"
                    >
                      <path
                        className="pipeline-wire"
                        d="M 76 4 L 76 20 Q 76 26 84 26 L 152 26 Q 160 26 160 34 L 160 40"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                      />
                      <path
                        className="pipeline-wire"
                        d="M 244 4 L 244 20 Q 244 26 236 26 L 168 26 Q 160 26 160 34 L 160 40"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.5"
                        strokeOpacity="0.7"
                      />
                    </svg>

                    <div className="rounded-md border border-[#34d399]/30 bg-[#0b1912] p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-mono-tech font-semibold text-[#edf5f0]">
                          GST vs Tally Reconciliation
                        </span>
                        <span className="text-[10px] font-mono-tech text-[#34d399]">
                          POSTGRESQL
                        </span>
                      </div>
                      <p className="text-[11px] text-[#8ca396]">
                        Matches GSTIN, invoice ID, taxable base &amp; flags ITC variance automatically.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Monospace Log / Schema Snippet */}
                <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-3.5 font-mono-tech text-[11px] leading-relaxed">
                  <div className="text-[#52675c] mb-1.5">// finance_reconciliation.summary</div>
                  <div className="flex justify-between text-[#8ca396]">
                    <span>gst_records_parsed</span>
                    <span className="text-[#edf5f0] tabular-nums">1,428</span>
                  </div>
                  <div className="flex justify-between text-[#8ca396]">
                    <span>tally_vouchers_synced</span>
                    <span className="text-[#edf5f0] tabular-nums">1,419</span>
                  </div>
                  <div className="flex justify-between text-[#8ca396]">
                    <span>exact_itc_matches</span>
                    <span className="text-[#34d399] tabular-nums">1,394 (97.6%)</span>
                  </div>
                  <div className="flex justify-between text-[#8ca396]">
                    <span>variance_flagged</span>
                    <span className="text-[#e5a93b] tabular-nums">34 exceptions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
