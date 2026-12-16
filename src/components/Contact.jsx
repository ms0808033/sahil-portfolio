import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { Mail, MessageCircle, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const sectionRef = useRef(null);
  const hasRevealed = useRef(false);
  const [copied, setCopied] = useState(false);

  const email = 'ms0808033@gmail.com';
  const whatsappMessage =
    "Hi Mohd. Sahil, I reviewed your portfolio and would like to discuss a Full Stack / MIS engineering project or opportunity.";
  const hireMeLink = `https://wa.me/917007986578?text=${encodeURIComponent(whatsappMessage)}`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true;
          animate(el.querySelectorAll('.contact-reveal'), {
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 650,
            delay: stagger(90),
            ease: 'outExpo',
          });
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="section-rule mb-16 sm:mb-24" />

      <div className="max-w-6xl mx-auto">
        <div className="contact-reveal opacity-0 flex items-center gap-3 mb-10">
          <span className="text-xs font-mono-tech tracking-[0.2em] text-[#34d399] uppercase">
            05 / Contact
          </span>
          <span className="h-[1px] w-10 bg-[#34d399]/40" />
        </div>

        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Main Inquiry Panel */}
          <div className="contact-reveal opacity-0 lg:col-span-7 rounded-xl border border-[#a7f3d0]/14 bg-[#0a110d] p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 dot-matrix opacity-35 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#edf5f0] mb-4 leading-tight">
                Need reliable full-stack engineering or{' '}
                <span className="font-serif-accent italic font-normal text-[#34d399]">
                  automated MIS systems?
                </span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#8ca396] leading-relaxed max-w-xl mb-8">
                Available for full-time engineering roles, PERN web applications, executive
                dashboards, and custom GST / Tally automation workflows. Direct communication—no
                middlemen.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3">
              <a
                href={hireMeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-lg bg-[#10b981] hover:bg-[#34d399] text-[#050907] font-semibold text-sm transition-colors"
              >
                <MessageCircle size={16} />
                <span>Message on WhatsApp</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-3 rounded-lg border border-[#a7f3d0]/14 bg-[#060b08] hover:border-[#34d399]/40 text-[#edf5f0] font-medium text-sm transition-colors"
              >
                <Mail size={16} className="text-[#34d399]" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="contact-reveal opacity-0 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="sm:col-span-2 lg:col-span-1 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg border border-[#34d399]/25 bg-[#0b1812] flex items-center justify-center text-[#34d399] shrink-0">
                  <Mail size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono-tech uppercase text-[#52675c]">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="block text-sm font-medium text-[#edf5f0] hover:text-[#34d399] truncate transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#a7f3d0]/12 bg-[#060b08] text-[11px] font-mono-tech text-[#8ca396] hover:text-[#34d399] hover:border-[#34d399]/35 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check size={12} className="text-[#34d399]" /> : <Copy size={12} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href="https://wa.me/917007986578"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] hover:border-[#34d399]/35 p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg border border-[#34d399]/25 bg-[#0b1812] flex items-center justify-center text-[#34d399] shrink-0">
                  <MessageCircle size={17} />
                </div>
                <div>
                  <span className="block text-[10px] font-mono-tech uppercase text-[#52675c]">
                    WhatsApp
                  </span>
                  <span className="block text-sm font-medium text-[#edf5f0]">+91 7007986578</span>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[#52675c] group-hover:text-[#34d399] transition-colors"
              />
            </a>

            <div className="rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-5 flex items-center gap-3.5 flex-1">
              <div className="w-10 h-10 rounded-lg border border-[#a7f3d0]/12 bg-[#060b08] flex items-center justify-center text-[#8ca396] shrink-0">
                <MapPin size={17} />
              </div>
              <div>
                <span className="block text-[10px] font-mono-tech uppercase text-[#52675c]">
                  Location &amp; Availability
                </span>
                <span className="block text-sm font-medium text-[#edf5f0]">
                  India · Remote &amp; On-site
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
