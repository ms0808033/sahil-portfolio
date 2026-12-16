import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger, svg } from 'animejs';
import {
  FileSpreadsheet,
  Database,
  GitCompare,
  Layers,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Boxes,
  Users,
  Wallet,
  CalendarClock,
  UserPlus,
  GraduationCap,
  CalendarDays,
  MessageSquare,
  Award,
  CheckSquare,
  Sparkles,
} from 'lucide-react';

const SUITE_MODULES = [
  {
    id: 'finance',
    name: 'Finance Module',
    surface: 'Web + API',
    icon: FileSpreadsheet,
    summary: 'GST Data (GSTR-1/2B/3B), Tally Data voucher sync & automated GST vs Tally reconciliation.',
  },
  {
    id: 'ims',
    name: 'IMS (Inventory)',
    surface: 'Web + Mobile',
    icon: Boxes,
    summary: 'Stock ledgers, inward/outward movement, SKU tracking, and reorder threshold alerts.',
  },
  {
    id: 'crm',
    name: 'CRM',
    surface: 'Web + Mobile',
    icon: Users,
    summary: 'Lead capture, deal pipeline stages, client follow-up reminders, and account history.',
  },
  {
    id: 'hr-payroll',
    name: 'HR & Payroll',
    surface: 'Web + Mobile',
    icon: Wallet,
    summary: 'Employee directory, salary structures, deductions, attendance-linked payouts, and payslips.',
  },
  {
    id: 'attendance',
    name: 'Attendance',
    surface: 'React Native + Web',
    icon: CalendarClock,
    summary: 'Daily shift check-in/out from the React Native app, leave requests, and regularization logs.',
  },
  {
    id: 'recruitment',
    name: 'Recruitment',
    surface: 'Web Core',
    icon: UserPlus,
    summary: 'Job requisitions, candidate screening stages, interview feedback, and offer tracking.',
  },
  {
    id: 'training',
    name: 'Training Module',
    surface: 'Web + Mobile',
    icon: GraduationCap,
    summary: 'Role-based onboarding tracks, SOP walkthroughs, assessments, and completion telemetry.',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    surface: 'Web + Mobile',
    icon: CalendarDays,
    summary: 'Unified company schedules, task due dates, leave overlays, and review milestones.',
  },
  {
    id: 'chat',
    name: 'In-House Chat System',
    surface: 'Real-Time',
    icon: MessageSquare,
    summary: 'Internal team messaging, department channels, file sharing, and task-linked threads.',
  },
  {
    id: 'scoring',
    name: 'Employee Scoring',
    surface: 'MIS Engine',
    icon: Award,
    summary: 'Automated KPI scoring from task turnaround, SLA adherence, and attendance consistency.',
  },
  {
    id: 'tasks',
    name: 'Task Modules',
    surface: 'Web + Mobile',
    icon: CheckSquare,
    summary: 'Checklist MIS, recurring assignments, delegated workflows, and escalation rules.',
  },
  {
    id: 'more',
    name: 'RBAC, Audit & More',
    surface: 'Core Infra',
    icon: Sparkles,
    summary: 'Granular role permissions, MD executive summaries, audit trails, and export pipelines.',
  },
];

const GST_RECORDS = [
  {
    gstin: '27AABCU9603R1ZM',
    supplier: 'Apex Industrial Logistics Pvt Ltd',
    invoiceNo: 'AIL/25-26/1042',
    returnType: 'GSTR-2B',
    taxable: '₹2,45,000',
    gstAmount: '₹44,100',
    itcStatus: 'Eligible',
  },
  {
    gstin: '07AAACG1205E1Z4',
    supplier: 'Northstar Packaging Solutions',
    invoiceNo: 'NPS-8821',
    returnType: 'GSTR-2B',
    taxable: '₹1,18,500',
    gstAmount: '₹21,330',
    itcStatus: 'Eligible',
  },
  {
    gstin: '24AADCB4190K1Z9',
    supplier: 'Vardhman Steel & Alloys',
    invoiceNo: 'VSA/2026/0394',
    returnType: 'GSTR-2B',
    taxable: '₹4,60,000',
    gstAmount: '₹82,800',
    itcStatus: 'Mismatch',
  },
  {
    gstin: '29AAFCS7742D1Z1',
    supplier: 'Kaveri Cloud Infrastructure',
    invoiceNo: 'KCI-09114',
    returnType: 'GSTR-1 / 2B',
    taxable: '₹72,000',
    gstAmount: '₹12,960',
    itcStatus: 'Eligible',
  },
  {
    gstin: '09AABCH5512P1Z8',
    supplier: 'Meridian Freight Carriers',
    invoiceNo: 'MFC/26/419',
    returnType: 'GSTR-2B',
    taxable: '₹94,200',
    gstAmount: '₹11,304',
    itcStatus: 'Held',
  },
];

const TALLY_RECORDS = [
  {
    voucherNo: 'PUR/25-26/0814',
    ledger: 'Apex Industrial Logistics Pvt Ltd',
    voucherType: 'Purchase',
    date: '14 Mar 2026',
    assessable: '₹2,45,000',
    bookedTax: '₹44,100',
    syncState: 'Synced',
  },
  {
    voucherNo: 'PUR/25-26/0819',
    ledger: 'Northstar Packaging Solutions',
    voucherType: 'Purchase',
    date: '16 Mar 2026',
    assessable: '₹1,18,500',
    bookedTax: '₹21,330',
    syncState: 'Synced',
  },
  {
    voucherNo: 'PUR/25-26/0823',
    ledger: 'Vardhman Steel & Alloys',
    voucherType: 'Purchase',
    date: '18 Mar 2026',
    assessable: '₹4,52,000',
    bookedTax: '₹81,360',
    syncState: 'Flagged',
  },
  {
    voucherNo: 'JRN/25-26/0142',
    ledger: 'Surya Office Utilities',
    voucherType: 'Journal',
    date: '21 Mar 2026',
    assessable: '₹36,400',
    bookedTax: '₹6,552',
    syncState: 'Unfiled in GST',
  },
  {
    voucherNo: 'PUR/25-26/0831',
    ledger: 'Kaveri Cloud Infrastructure',
    voucherType: 'Purchase',
    date: '24 Mar 2026',
    assessable: '₹72,000',
    bookedTax: '₹12,960',
    syncState: 'Synced',
  },
];

const RECONCILIATION_RECORDS = [
  {
    invoiceNo: 'AIL/25-26/1042',
    party: 'Apex Industrial Logistics Pvt Ltd',
    gstTax: '₹44,100',
    tallyTax: '₹44,100',
    delta: '₹0',
    status: 'Matched',
    category: 'matched',
    note: 'Exact GSTIN, invoice ID & tax match',
  },
  {
    invoiceNo: 'NPS-8821',
    party: 'Northstar Packaging Solutions',
    gstTax: '₹21,330',
    tallyTax: '₹21,330',
    delta: '₹0',
    status: 'Matched',
    category: 'matched',
    note: 'ITC verified against GSTR-2B',
  },
  {
    invoiceNo: 'VSA/2026/0394',
    party: 'Vardhman Steel & Alloys',
    gstTax: '₹82,800',
    tallyTax: '₹81,360',
    delta: '+₹1,440',
    status: 'Tax Variance',
    category: 'mismatch',
    note: 'Rate/taxable base differs from Tally voucher',
  },
  {
    invoiceNo: 'MFC/26/419',
    party: 'Meridian Freight Carriers',
    gstTax: '₹11,304',
    tallyTax: '—',
    delta: '+₹11,304',
    status: 'Missing in Tally',
    category: 'mismatch',
    note: 'Present in GSTR-2B; pending voucher entry',
  },
  {
    invoiceNo: 'JRN/25-26/0142',
    party: 'Surya Office Utilities',
    gstTax: '—',
    tallyTax: '₹6,552',
    delta: '-₹6,552',
    status: 'Missing in GST',
    category: 'mismatch',
    note: 'Supplier yet to file GSTR-1 for period',
  },
  {
    invoiceNo: 'KCI-09114',
    party: 'Kaveri Cloud Infrastructure',
    gstTax: '₹12,960',
    tallyTax: '₹12,960',
    delta: '₹0',
    status: 'Matched',
    category: 'matched',
    note: 'Exact GSTIN, invoice ID & tax match',
  },
];

const MOBILE_CAPABILITIES = [
  {
    title: 'Daily Attendance & Shift Punch',
    detail: 'One-tap check-in/out synced directly to HR Payroll & Management Dashboards.',
  },
  {
    title: 'In-House Chat & Notifications',
    detail: 'Department channels, direct threads, and instant task/approval push alerts.',
  },
  {
    title: 'Task Modules & Employee Scoring',
    detail: 'Update checklist progress, submit field tasks, and view live KPI scorecards.',
  },
  {
    title: 'Calendar, CRM & Approvals',
    detail: 'Follow up on CRM leads, check team schedules, and approve requests on mobile.',
  },
];

const TABS = [
  { id: 'reconcile', label: 'GST vs Tally Data', icon: GitCompare },
  { id: 'gst', label: 'GST Data', icon: FileSpreadsheet },
  { id: 'tally', label: 'Tally Data', icon: Database },
  { id: 'mobile', label: 'React Native App', icon: Smartphone },
  { id: 'architecture', label: 'System Architecture', icon: Layers },
];

const BizzomationShowcase = () => {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const hasRevealed = useRef(false);

  const [activeTab, setActiveTab] = useState('reconcile');
  const [selectedModule, setSelectedModule] = useState('finance');
  const [reconFilter, setReconFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true;
          animate(el.querySelectorAll('.bizz-reveal'), {
            opacity: [0, 1],
            translateY: [22, 0],
            duration: 700,
            delay: stagger(80),
            ease: 'outExpo',
          });
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!panelRef.current) return;
    animate(panelRef.current, {
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 320,
      ease: 'outExpo',
    });

    if (activeTab === 'architecture') {
      const paths = panelRef.current.querySelectorAll('.arch-wire');
      if (paths.length) {
        animate(svg.createDrawable(paths), {
          draw: ['0 0', '0 1'],
          duration: 850,
          delay: stagger(110),
          ease: 'inOutQuad',
        });
      }
    }
  }, [activeTab]);

  const filteredRecon = RECONCILIATION_RECORDS.filter((row) => {
    const matchesFilter = reconFilter === 'all' || row.category === reconFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.invoiceNo.toLowerCase().includes(q) ||
      row.party.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  const activeSuiteModule =
    SUITE_MODULES.find((m) => m.id === selectedModule) || SUITE_MODULES[0];

  const renderStatusBadge = (status) => {
    if (status === 'Matched' || status === 'Eligible' || status === 'Synced') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#064e3b]/55 text-[#34d399] border border-[#34d399]/25">
          <CheckCircle2 size={11} />
          {status}
        </span>
      );
    }
    if (status === 'Tax Variance' || status === 'Mismatch' || status === 'Flagged' || status === 'Held') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#3a280a]/60 text-[#e5a93b] border border-[#e5a93b]/30">
          <AlertTriangle size={11} />
          {status}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-[#2b1515]/60 text-[#f87171] border border-[#f87171]/25">
        <XCircle size={11} />
        {status}
      </span>
    );
  };

  return (
    <section
      id="bizzomation"
      ref={sectionRef}
      className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="section-rule mb-16 sm:mb-24" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="bizz-reveal opacity-0 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-mono-tech tracking-[0.2em] text-[#34d399] uppercase">
                01 / Flagship Platform · Web + Mobile
              </span>
              <span className="h-[1px] w-10 bg-[#34d399]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#edf5f0] tracking-tight">
              Bizzomation{' '}
              <span className="font-serif-accent italic font-normal text-[#8ca396]">
                — Full-Stack ERP &amp; Mobile App
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              'React',
              'React Native App',
              'Node.js',
              'Express',
              'PostgreSQL',
            ].map((tag) => (
              <span
                key={tag}
                className={`px-3 py-1 rounded-md border text-xs font-mono-tech ${
                  tag === 'React Native App'
                    ? 'border-[#34d399]/35 bg-[#0b1912] text-[#34d399]'
                    : 'border-[#a7f3d0]/12 bg-[#0a110d] text-[#8ca396]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Overview + React Native Callout */}
        <div className="bizz-reveal opacity-0 grid lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-8 rounded-xl border border-[#a7f3d0]/10 bg-[#0a110d] p-6 sm:p-7">
            <p className="text-[15px] text-[#edf5f0] leading-relaxed mb-4">
              Built end-to-end as a unified web platform and{' '}
              <span className="text-[#34d399] font-medium">React Native mobile app</span>,{' '}
              <strong>Bizzomation</strong> replaces disconnected spreadsheets with one relational
              PostgreSQL system covering operations, people, communication, and finance.
            </p>
            <p className="text-sm text-[#8ca396] leading-relaxed">
              The platform brings together{' '}
              <span className="text-[#edf5f0]">
                IMS, CRM, HR &amp; Payroll, Attendance, Recruitment, Training, Calendar, In-House Chat,
                Employee Scoring, Task Modules
              </span>
              , and a dedicated <span className="text-[#a7f3d0]">Finance Module</span> that ingests{' '}
              <span className="text-[#edf5f0]">GST Data</span> and{' '}
              <span className="text-[#edf5f0]">Tally Data</span> to run deterministic{' '}
              <span className="text-[#edf5f0]">GST vs Tally reconciliation</span>.
            </p>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-[#34d399]/25 bg-[#0b1711] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#34d399] uppercase mb-2">
                <Smartphone size={14} />
                <span>React Native Companion App</span>
              </div>
              <p className="text-sm font-semibold text-[#edf5f0] mb-2">
                Cross-Platform Mobile Client
              </p>
              <p className="text-xs text-[#8ca396] leading-relaxed">
                Developed the Bizzomation mobile application in{' '}
                <span className="text-[#edf5f0]">React Native</span> so teams can mark attendance,
                use the in-house chat system, update tasks, check calendar events, and view scoring
                on the move.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('mobile')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#a7f3d0] hover:text-[#34d399] transition-colors cursor-pointer self-start"
            >
              <span>Inspect React Native app →</span>
            </button>
          </div>
        </div>

        {/* Complete Bizzomation Module Directory */}
        <div className="bizz-reveal opacity-0 rounded-xl border border-[#a7f3d0]/12 bg-[#0a110d] p-5 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#34d399]">
                Suite Modules Directory
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#edf5f0]">
                12 Integrated Modules inside Bizzomation
              </h3>
            </div>
            <span className="text-xs font-mono-tech text-[#52675c]">
              Select any module to inspect its scope
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 mb-5">
            {SUITE_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isSelected = selectedModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setSelectedModule(mod.id);
                    if (mod.id === 'finance') setActiveTab('reconcile');
                  }}
                  className={`text-left p-3 sm:p-3.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-[#34d399]/50 bg-[#0d1c14]'
                      : 'border-[#a7f3d0]/10 bg-[#060b08] hover:border-[#a7f3d0]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      size={14}
                      className={`${isSelected ? 'text-[#34d399]' : 'text-[#8ca396]'} shrink-0`}
                    />
                    <span className="hidden sm:inline text-[10px] font-mono-tech text-[#52675c] truncate">
                      {mod.surface}
                    </span>
                  </div>
                  <div>
                    <div
                      className={`text-xs font-semibold leading-snug ${
                        isSelected ? 'text-[#edf5f0]' : 'text-[#a7f3d0]/85'
                      }`}
                    >
                      {mod.name}
                    </div>
                    <span className="sm:hidden block text-[10px] font-mono-tech text-[#52675c] mt-0.5 truncate">
                      {mod.surface}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Module Detail Bar */}
          <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] px-3.5 sm:px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2.5">
              <span className="self-start px-2 py-0.5 rounded bg-[#064e3b]/60 text-[10px] font-mono-tech text-[#34d399] shrink-0">
                {activeSuiteModule.name}
              </span>
              <span className="text-xs text-[#8ca396] leading-relaxed">{activeSuiteModule.summary}</span>
            </div>
            <span className="text-[11px] font-mono-tech text-[#52675c] shrink-0">
              Surface: {activeSuiteModule.surface}
            </span>
          </div>
        </div>

        {/* Interactive Finance & Mobile Workbench */}
        <div className="bizz-reveal opacity-0 rounded-xl border border-[#a7f3d0]/14 bg-[#080f0b] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
          {/* Workbench Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 px-4 sm:px-5 py-4 border-b border-[#a7f3d0]/10 bg-[#0a130e]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-[#34d399] shrink-0" />
              <span className="text-xs font-mono-tech text-[#edf5f0]">
                Bizzomation / Finance &amp; Platform Workbench
              </span>
              <span className="hidden sm:inline-block text-[11px] font-mono-tech text-[#52675c]">
                · Interactive Spec Preview
              </span>
            </div>

            {/* Module Tabs — horizontal swipe strip on mobile, wrap on tablet+ */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 sm:flex-wrap"
              role="tablist"
              aria-label="Bizzomation Workbench Tabs"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-md text-xs font-mono-tech transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#10b981] text-[#050907] font-semibold'
                        : 'bg-[#0e1913] text-[#8ca396] border border-[#a7f3d0]/10 hover:text-[#edf5f0] hover:border-[#34d399]/30'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div ref={panelRef} className="p-4 sm:p-6">
            {activeTab === 'reconcile' && (
              <div>
                {/* Summary Bar + Controls */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1">
                    <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#0b1410] px-3.5 py-2.5">
                      <span className="block text-[10px] font-mono-tech text-[#52675c] uppercase">
                        Reconciled Tax
                      </span>
                      <span className="text-base font-semibold text-[#edf5f0] tabular-nums">
                        ₹1,72,494
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#0b1410] px-3.5 py-2.5">
                      <span className="block text-[10px] font-mono-tech text-[#52675c] uppercase">
                        Exact Matches
                      </span>
                      <span className="text-base font-semibold text-[#34d399] tabular-nums">
                        3 / 6 Sample
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#0b1410] px-3.5 py-2.5">
                      <span className="block text-[10px] font-mono-tech text-[#52675c] uppercase">
                        Net Variance
                      </span>
                      <span className="text-base font-semibold text-[#e5a93b] tabular-nums">
                        ₹6,192
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#0b1410] px-3.5 py-2.5">
                      <span className="block text-[10px] font-mono-tech text-[#52675c] uppercase">
                        Exceptions
                      </span>
                      <span className="text-base font-semibold text-[#edf5f0] tabular-nums">
                        3 Flagged
                      </span>
                    </div>
                  </div>

                  {/* Filter + Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <div className="relative w-full sm:w-52">
                      <Search
                        size={13}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#52675c]"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter party or invoice..."
                        className="w-full pl-8 pr-3 py-2 sm:py-1.5 rounded-md border border-[#a7f3d0]/12 bg-[#060b08] text-xs font-mono-tech text-[#edf5f0] placeholder:text-[#52675c] focus:outline-none focus:border-[#34d399]/50"
                      />
                    </div>
                    <div className="grid grid-cols-3 sm:flex gap-1.5">
                      {[
                        { key: 'all', label: 'All' },
                        { key: 'matched', label: 'Matched' },
                        { key: 'mismatch', label: 'Discrepancies' },
                      ].map((f) => (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => setReconFilter(f.key)}
                          className={`px-2.5 py-2 sm:py-1.5 rounded-md text-[11px] font-mono-tech transition-colors cursor-pointer text-center ${
                            reconFilter === f.key
                              ? 'bg-[#13261d] text-[#34d399] border border-[#34d399]/35'
                              : 'bg-[#0b1410] text-[#8ca396] border border-[#a7f3d0]/10 hover:text-[#edf5f0]'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Stacked Cards (< md) */}
                <div className="md:hidden space-y-2.5">
                  {filteredRecon.length === 0 ? (
                    <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] py-8 px-4 text-center text-xs font-mono-tech text-[#52675c]">
                      No reconciliation entries match your current filter.
                    </div>
                  ) : (
                    filteredRecon.map((row) => (
                      <div
                        key={row.invoiceNo}
                        className="rounded-lg border border-[#a7f3d0]/12 bg-[#060b08] p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="block font-mono-tech text-[11px] text-[#a7f3d0]">
                              {row.invoiceNo}
                            </span>
                            <h4 className="text-sm font-medium text-[#edf5f0] truncate">
                              {row.party}
                            </h4>
                          </div>
                          <div className="shrink-0">{renderStatusBadge(row.status)}</div>
                        </div>

                        <p className="text-[11px] text-[#52675c]">{row.note}</p>

                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#a7f3d0]/8 text-xs font-mono-tech">
                          <div>
                            <span className="block text-[10px] text-[#52675c]">GST Tax</span>
                            <span className="text-[#edf5f0] tabular-nums">{row.gstTax}</span>
                          </div>
                          <div>
                            <span className="block text-[10px] text-[#52675c]">Tally Tax</span>
                            <span className="text-[#8ca396] tabular-nums">{row.tallyTax}</span>
                          </div>
                          <div className="text-right">
                            <span className="block text-[10px] text-[#52675c]">Delta</span>
                            <span
                              className={`tabular-nums ${
                                row.delta === '₹0' ? 'text-[#52675c]' : 'text-[#e5a93b]'
                              }`}
                            >
                              {row.delta}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Tablet & Desktop Table (md+) */}
                <div className="hidden md:block ledger-scroll overflow-x-auto rounded-lg border border-[#a7f3d0]/10 bg-[#060b08]">
                  <table className="w-full text-left border-collapse min-w-[740px]">
                    <thead>
                      <tr className="border-b border-[#a7f3d0]/10 bg-[#09110d] text-[11px] font-mono-tech uppercase text-[#52675c]">
                        <th className="py-3 px-4 font-medium">Invoice / Voucher</th>
                        <th className="py-3 px-4 font-medium">Counterparty</th>
                        <th className="py-3 px-4 font-medium text-right">GST Portal Tax</th>
                        <th className="py-3 px-4 font-medium text-right">Tally Book Tax</th>
                        <th className="py-3 px-4 font-medium text-right">Delta</th>
                        <th className="py-3 px-4 font-medium">Audit Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#a7f3d0]/8 text-[13px]">
                      {filteredRecon.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-xs font-mono-tech text-[#52675c]">
                            No reconciliation entries match your current filter.
                          </td>
                        </tr>
                      ) : (
                        filteredRecon.map((row) => (
                          <tr
                            key={row.invoiceNo}
                            className="hover:bg-[#0d1812] transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono-tech text-xs text-[#a7f3d0]">
                              {row.invoiceNo}
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="text-[#edf5f0] font-medium">{row.party}</div>
                              <div className="text-[11px] text-[#52675c]">{row.note}</div>
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono-tech text-[#edf5f0] tabular-nums">
                              {row.gstTax}
                            </td>
                            <td className="py-3.5 px-4 text-right font-mono-tech text-[#8ca396] tabular-nums">
                              {row.tallyTax}
                            </td>
                            <td
                              className={`py-3.5 px-4 text-right font-mono-tech tabular-nums ${
                                row.delta === '₹0' ? 'text-[#52675c]' : 'text-[#e5a93b]'
                              }`}
                            >
                              {row.delta}
                            </td>
                            <td className="py-3.5 px-4">{renderStatusBadge(row.status)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'gst' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <p className="text-xs font-mono-tech text-[#8ca396]">
                    Normalized GSTR-1 / GSTR-2B / GSTR-3B return staging tables stored in PostgreSQL
                  </p>
                  <span className="text-[11px] font-mono-tech text-[#34d399]">
                    GSTIN Checksum + ITC Rule Validation
                  </span>
                </div>

                {/* Mobile GST Cards (< md) */}
                <div className="md:hidden space-y-2.5">
                  {GST_RECORDS.map((row) => (
                    <div
                      key={row.invoiceNo}
                      className="rounded-lg border border-[#a7f3d0]/12 bg-[#060b08] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-mono-tech text-[11px] text-[#a7f3d0]">
                            {row.invoiceNo} · {row.returnType}
                          </span>
                          <h4 className="text-sm font-medium text-[#edf5f0] truncate">
                            {row.supplier}
                          </h4>
                          <span className="block font-mono-tech text-[10px] text-[#52675c] mt-0.5">
                            GSTIN: {row.gstin}
                          </span>
                        </div>
                        <div className="shrink-0">{renderStatusBadge(row.itcStatus)}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#a7f3d0]/8 text-xs font-mono-tech">
                        <div>
                          <span className="block text-[10px] text-[#52675c]">Taxable Value</span>
                          <span className="text-[#edf5f0] tabular-nums">{row.taxable}</span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] text-[#52675c]">Total GST</span>
                          <span className="text-[#34d399] tabular-nums">{row.gstAmount}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden md:block ledger-scroll overflow-x-auto rounded-lg border border-[#a7f3d0]/10 bg-[#060b08]">
                  <table className="w-full text-left border-collapse min-w-[720px]">
                    <thead>
                      <tr className="border-b border-[#a7f3d0]/10 bg-[#09110d] text-[11px] font-mono-tech uppercase text-[#52675c]">
                        <th className="py-3 px-4 font-medium">Supplier GSTIN</th>
                        <th className="py-3 px-4 font-medium">Vendor Name</th>
                        <th className="py-3 px-4 font-medium">Invoice No.</th>
                        <th className="py-3 px-4 font-medium">Return</th>
                        <th className="py-3 px-4 font-medium text-right">Taxable Value</th>
                        <th className="py-3 px-4 font-medium text-right">Total GST</th>
                        <th className="py-3 px-4 font-medium">ITC Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#a7f3d0]/8 text-[13px]">
                      {GST_RECORDS.map((row) => (
                        <tr key={row.invoiceNo} className="hover:bg-[#0d1812] transition-colors">
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#8ca396]">
                            {row.gstin}
                          </td>
                          <td className="py-3.5 px-4 text-[#edf5f0] font-medium">
                            {row.supplier}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#a7f3d0]">
                            {row.invoiceNo}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#8ca396]">
                            {row.returnType}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono-tech text-[#edf5f0] tabular-nums">
                            {row.taxable}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono-tech text-[#34d399] tabular-nums">
                            {row.gstAmount}
                          </td>
                          <td className="py-3.5 px-4">{renderStatusBadge(row.itcStatus)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'tally' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <p className="text-xs font-mono-tech text-[#8ca396]">
                    Synced Tally Prime / ERP vouchers mapped to party ledgers and GST tax heads
                  </p>
                  <span className="text-[11px] font-mono-tech text-[#34d399]">
                    Purchase · Journal · Debit Note Register
                  </span>
                </div>

                {/* Mobile Tally Cards (< md) */}
                <div className="md:hidden space-y-2.5">
                  {TALLY_RECORDS.map((row) => (
                    <div
                      key={row.voucherNo}
                      className="rounded-lg border border-[#a7f3d0]/12 bg-[#060b08] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block font-mono-tech text-[11px] text-[#a7f3d0]">
                            {row.voucherNo} · {row.voucherType}
                          </span>
                          <h4 className="text-sm font-medium text-[#edf5f0] truncate">
                            {row.ledger}
                          </h4>
                          <span className="block font-mono-tech text-[10px] text-[#52675c] mt-0.5">
                            {row.date}
                          </span>
                        </div>
                        <div className="shrink-0">{renderStatusBadge(row.syncState)}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#a7f3d0]/8 text-xs font-mono-tech">
                        <div>
                          <span className="block text-[10px] text-[#52675c]">Assessable</span>
                          <span className="text-[#edf5f0] tabular-nums">{row.assessable}</span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] text-[#52675c]">Booked Tax</span>
                          <span className="text-[#34d399] tabular-nums">{row.bookedTax}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden md:block ledger-scroll overflow-x-auto rounded-lg border border-[#a7f3d0]/10 bg-[#060b08]">
                  <table className="w-full text-left border-collapse min-w-[720px]">
                    <thead>
                      <tr className="border-b border-[#a7f3d0]/10 bg-[#09110d] text-[11px] font-mono-tech uppercase text-[#52675c]">
                        <th className="py-3 px-4 font-medium">Voucher No.</th>
                        <th className="py-3 px-4 font-medium">Party Ledger</th>
                        <th className="py-3 px-4 font-medium">Type</th>
                        <th className="py-3 px-4 font-medium">Date</th>
                        <th className="py-3 px-4 font-medium text-right">Assessable</th>
                        <th className="py-3 px-4 font-medium text-right">Booked Tax</th>
                        <th className="py-3 px-4 font-medium">Sync State</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#a7f3d0]/8 text-[13px]">
                      {TALLY_RECORDS.map((row) => (
                        <tr key={row.voucherNo} className="hover:bg-[#0d1812] transition-colors">
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#a7f3d0]">
                            {row.voucherNo}
                          </td>
                          <td className="py-3.5 px-4 text-[#edf5f0] font-medium">
                            {row.ledger}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#8ca396]">
                            {row.voucherType}
                          </td>
                          <td className="py-3.5 px-4 font-mono-tech text-xs text-[#8ca396]">
                            {row.date}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono-tech text-[#edf5f0] tabular-nums">
                            {row.assessable}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono-tech text-[#34d399] tabular-nums">
                            {row.bookedTax}
                          </td>
                          <td className="py-3.5 px-4">{renderStatusBadge(row.syncState)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'mobile' && (
              <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-5 sm:p-7">
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded border border-[#34d399]/30 bg-[#0b1912] text-[11px] font-mono-tech text-[#34d399]">
                      <Smartphone size={13} />
                      <span>REACT NATIVE · ANDROID &amp; IOS CLIENT</span>
                    </div>
                    <h4 className="text-xl font-bold text-[#edf5f0]">
                      Bizzomation Mobile App — Built with React Native
                    </h4>
                    <p className="text-sm text-[#8ca396] leading-relaxed">
                      Designed and built the companion Bizzomation mobile application using{' '}
                      <span className="text-[#edf5f0]">React Native</span>, sharing the same
                      Node.js/Express REST APIs and PostgreSQL data model as the web suite. Field
                      teams, managers, and HR stay synchronized in real time.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      {MOBILE_CAPABILITIES.map((cap) => (
                        <div
                          key={cap.title}
                          className="rounded-lg border border-[#a7f3d0]/10 bg-[#0b1410] p-3.5"
                        >
                          <div className="text-xs font-semibold text-[#edf5f0] mb-1">
                            {cap.title}
                          </div>
                          <p className="text-[11px] text-[#8ca396] leading-relaxed">
                            {cap.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Screen Wireframe Card */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-full max-w-[300px] rounded-2xl border border-[#34d399]/30 bg-[#0a130e] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#a7f3d0]/10">
                        <div>
                          <span className="block text-[10px] font-mono-tech text-[#34d399]">
                            BIZZOMATION MOBILE
                          </span>
                          <span className="text-xs font-semibold text-[#edf5f0]">
                            Daily Workspace
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-[#064e3b] text-[10px] font-mono-tech text-[#a7f3d0]">
                          RN App
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-3 flex items-center justify-between">
                          <div>
                            <span className="block text-[10px] font-mono-tech text-[#52675c]">
                              ATTENDANCE
                            </span>
                            <span className="text-[#edf5f0] font-medium">Checked in · 09:32 AM</span>
                          </div>
                          <span className="w-2 h-2 rounded-full bg-[#34d399]" />
                        </div>

                        <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-3">
                          <span className="block text-[10px] font-mono-tech text-[#52675c] mb-1">
                            IN-HOUSE CHAT · #FINANCE-OPS
                          </span>
                          <span className="text-[#8ca396]">
                            GSTR-2B vs Tally batch synced (3 exceptions flagged).
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-2.5">
                            <span className="block text-[10px] font-mono-tech text-[#52675c]">
                              EMP SCORE
                            </span>
                            <span className="text-sm font-bold text-[#34d399] tabular-nums">
                              94 / 100
                            </span>
                          </div>
                          <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-2.5">
                            <span className="block text-[10px] font-mono-tech text-[#52675c]">
                              TASKS DUE
                            </span>
                            <span className="text-sm font-bold text-[#edf5f0] tabular-nums">
                              4 Active
                            </span>
                          </div>
                        </div>

                        <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-2.5 flex items-center justify-between text-[11px] font-mono-tech text-[#8ca396]">
                          <span>IMS · CRM · Payroll · Calendar</span>
                          <span className="text-[#34d399]">Synced</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="rounded-lg border border-[#a7f3d0]/10 bg-[#060b08] p-4 sm:p-6 lg:p-7">
                <div className="grid lg:grid-cols-3 gap-4 items-center">
                  {/* Left: Client & Ingestion Sources */}
                  <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#34d399] uppercase mb-1">
                        Client Layer
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">
                        React Web + React Native App
                      </h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        Unified web dashboard and React Native mobile app for attendance, chat,
                        tasks, CRM &amp; approvals.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#34d399] uppercase mb-1">
                        Finance Source 01
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">GST Portal Exports</h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        GSTR-1, GSTR-2B &amp; GSTR-3B ingestion with GSTIN &amp; ITC validation.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#34d399] uppercase mb-1">
                        Finance Source 02
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">Tally Prime / ERP</h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        Voucher sync capturing party ledgers, tax heads &amp; invoice dates.
                      </p>
                    </div>
                  </div>

                  {/* Center: SVG Wires + PostgreSQL Engine */}
                  <div className="flex flex-col items-center justify-center py-1 lg:py-2">
                    <div className="lg:hidden text-[11px] font-mono-tech text-[#34d399] mb-2">
                      ↓
                    </div>
                    <svg
                      viewBox="0 0 260 46"
                      className="w-full max-w-[260px] h-11 hidden lg:block mb-2"
                      aria-hidden="true"
                    >
                      <path
                        className="arch-wire"
                        d="M 10 23 L 250 23"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="1.5"
                        strokeOpacity="0.65"
                      />
                      <path
                        className="arch-wire"
                        d="M 242 17 L 252 23 L 242 29"
                        fill="none"
                        stroke="#34d399"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <div className="w-full rounded-xl border border-[#34d399]/35 bg-[#0b1912] p-5 text-center">
                      <span className="inline-block px-2 py-0.5 rounded bg-[#064e3b] text-[10px] font-mono-tech text-[#a7f3d0] mb-2">
                        NODE · EXPRESS · POSTGRESQL
                      </span>
                      <h4 className="text-base font-bold text-[#edf5f0] mb-1.5">
                        Bizzomation Core Engine
                      </h4>
                      <p className="text-xs text-[#8ca396] leading-relaxed">
                        Powers IMS, CRM, HR Payroll, Recruitment, Training, Calendar, In-House Chat,
                        Employee Scoring &amp; GST vs Tally SQL reconciliation.
                      </p>
                    </div>

                    <div className="lg:hidden text-[11px] font-mono-tech text-[#10b981] mt-2">
                      ↓
                    </div>
                    <svg
                      viewBox="0 0 260 46"
                      className="w-full max-w-[260px] h-11 hidden lg:block mt-2"
                      aria-hidden="true"
                    >
                      <path
                        className="arch-wire"
                        d="M 10 23 L 250 23"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.5"
                        strokeOpacity="0.65"
                      />
                      <path
                        className="arch-wire"
                        d="M 242 17 L 252 23 L 242 29"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Right: Outputs */}
                  <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3">
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#a7f3d0] uppercase mb-1">
                        Output 01
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">
                        GST vs Tally Exception Queue
                      </h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        Isolates missing vouchers, tax rate mismatches, and ITC holdbacks.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#a7f3d0] uppercase mb-1">
                        Output 02
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">
                        People, Chat &amp; Scoring Sync
                      </h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        Real-time chat threads, payroll cycles, attendance logs, and KPI scores.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#a7f3d0]/12 bg-[#0b1410] p-4">
                      <span className="block text-[10px] font-mono-tech text-[#a7f3d0] uppercase mb-1">
                        Output 03
                      </span>
                      <h4 className="text-sm font-semibold text-[#edf5f0]">
                        Executive MIS &amp; Audit Packs
                      </h4>
                      <p className="text-xs text-[#8ca396] mt-1">
                        Live departmental KPIs and audit-ready financial &amp; inventory exports.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BizzomationShowcase;
