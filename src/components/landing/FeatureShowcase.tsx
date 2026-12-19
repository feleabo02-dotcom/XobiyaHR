import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  ShoppingCart,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  Check,
} from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { useAuth } from '../../lib/AuthContext';
import { cn } from '../../lib/utils';

interface ShowcaseStep {
  num: string;
  label: string;
  route: string;
  icon: typeof Users;
  title: string;
  description: string;
  points: { title: string; subtitle: string }[];
  ctaLabel: string;
}

const STEPS: ShowcaseStep[] = [
  {
    num: '01',
    label: 'WORKFORCE',
    route: '/workers',
    icon: Users,
    title: 'Your entire team in one view',
    description:
      'Manage employee profiles, positions, departments, and leave requests from one clean workspace.',
    points: [
      { title: 'Employee directory', subtitle: 'Contracts, roles, and reporting lines' },
      { title: 'Leave & attendance', subtitle: 'Automated balances and approvals' },
      { title: 'Open positions', subtitle: 'Track headcount against live budgets' },
    ],
    ctaLabel: 'Explore HR',
  },
  {
    num: '02',
    label: 'PROCUREMENT',
    route: '/procurement',
    icon: ShoppingCart,
    title: 'From request to purchase order',
    description:
      'Turn approved team requests into supplier purchase orders in seconds with full status visibility.',
    points: [
      { title: 'Fast requisitions', subtitle: 'Approval routing for every department' },
      { title: 'Supplier catalogs', subtitle: 'Compare vendors and track deliveries' },
      { title: 'Asset custody', subtitle: 'Link equipment directly to each worker' },
    ],
    ctaLabel: 'Explore Procurement',
  },
  {
    num: '03',
    label: 'FINANCE',
    route: '/sales',
    icon: BarChart3,
    title: 'Clear numbers, zero guesswork',
    description:
      'Connect sales orders, invoicing, and payroll costs directly to live reporting dashboards.',
    points: [
      { title: 'Sales & invoicing', subtitle: 'Track quotes, orders, and payments' },
      { title: 'Department budgets', subtitle: 'Compare spend to approved targets' },
      { title: 'Executive reports', subtitle: 'Ready for fast month-end close' },
    ],
    ctaLabel: 'Explore Finance',
  },
  {
    num: '04',
    label: 'SECURITY',
    route: '/dashboard',
    icon: ShieldCheck,
    title: 'The right access for every role',
    description:
      'Protect HR and financial data with built-in role permissions enforced across every screen.',
    points: [
      { title: 'Five scoped roles', subtitle: 'Admin, Manager, Accountant, Sales, Employee' },
      { title: 'Route-level control', subtitle: 'Enforced on API and sidebar menus' },
      { title: 'Clear audit trail', subtitle: 'Timestamped history on approvals' },
    ],
    ctaLabel: 'Open Workspace',
  },
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function LaptopFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="w-full max-w-[460px] mx-auto">
      <div className="rounded-t-xl bg-white dark:bg-slate-950 border-[5px] border-b-0 border-slate-900 dark:border-slate-700 shadow-[0_24px_50px_rgba(15,23,42,0.16)] overflow-hidden">
        {/* Browser Chrome */}
        <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <div className="flex-1 mx-2 px-2 py-0.5 rounded bg-white dark:bg-slate-950 text-[9px] font-mono text-slate-400 truncate text-center">
            {url}
          </div>
        </div>

        {/* Clean ERP Desktop Screen */}
        <div className="flex h-[250px] bg-slate-50/70 dark:bg-slate-950">
          {/* Mini App Sidebar */}
          <div className="hidden sm:flex w-11 flex-col items-center py-3 gap-2.5 bg-slate-900 border-r border-slate-800 shrink-0">
            <BrandLogo size="sm" className="w-6 h-6 rounded-md" />
            <div className="w-5 h-5 rounded bg-white/10" />
            <div className="w-5 h-5 rounded bg-white/5" />
            <div className="w-5 h-5 rounded bg-white/5" />
            <div className="w-5 h-5 rounded bg-white/5" />
          </div>
          {/* Main Workspace Area */}
          <div className="flex-1 p-4 flex flex-col justify-between min-w-0 bg-white dark:bg-slate-950">
            {children}
          </div>
        </div>
      </div>

      {/* Slim Laptop Base */}
      <div className="relative h-2.5 -mx-3 rounded-b-lg bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-800 shadow-md">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-b-md bg-slate-500/40 dark:bg-slate-900/60" />
      </div>
    </div>
  );
}

function StepMockup({ num }: { num: string }) {
  if (num === '01') {
    return (
      <LaptopFrame url="app.xobiyaerp.com/workers">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-900 dark:text-white">Workers Directory</span>
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full font-semibold">
              1,284 Active
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Departments', value: '12' },
              { label: 'Open Roles', value: '18' },
              { label: 'On Leave', value: '6' },
            ].map((k) => (
              <div key={k.label} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                <p className="text-[9px] text-slate-500">{k.label}</p>
                <p className="text-sm font-bold font-mono text-slate-900 dark:text-white">{k.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          {[
            { name: 'Sara Tesfaye', dept: 'Engineering', status: 'Active' },
            { name: 'Dawit Girma', dept: 'Design', status: 'On Leave' },
            { name: 'Hanna Bekele', dept: 'Finance', status: 'Active' },
          ].map((p) => (
            <div key={p.name} className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50/80 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded-full bg-slate-900 dark:bg-slate-700 text-white text-[9px] font-bold flex items-center justify-center shrink-0">
                  {p.name.charAt(0)}
                </span>
                <span className="text-[11px] font-semibold text-slate-900 dark:text-white truncate">{p.name}</span>
                <span className="text-[10px] text-slate-400 hidden sm:inline">· {p.dept}</span>
              </div>
              <span
                className={cn(
                  'px-2 py-0.5 rounded-full text-[9px] font-bold shrink-0',
                  p.status === 'Active'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-orange-50 text-[#D64000] dark:bg-orange-950 dark:text-[#FF7438]'
                )}
              >
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </LaptopFrame>
    );
  }

  if (num === '02') {
    return (
      <LaptopFrame url="app.xobiyaerp.com/procurement">
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 text-white">
          <div>
            <p className="text-[9px] text-slate-400">Committed Spend</p>
            <p className="text-lg font-bold font-mono">$194,200</p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-semibold">
            97.8% on-time
          </span>
        </div>
        <div className="space-y-1.5">
          {[
            { id: 'PO-4821', desc: '24 Workstations', amount: '$38,400', state: 'Received' },
            { id: 'PO-4825', desc: 'Office Hardware', amount: '$14,200', state: 'Approved' },
            { id: 'PO-4829', desc: 'Cloud Licenses', amount: '$22,000', state: 'Pending' },
          ].map((po) => (
            <div key={po.id} className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 gap-2">
              <div className="min-w-0">
                <span className="text-[11px] font-bold font-mono text-slate-900 dark:text-white">{po.id}</span>
                <span className="text-[10px] text-slate-500 ml-2 truncate">{po.desc}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-mono font-semibold text-slate-700 dark:text-slate-300">{po.amount}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {po.state}
                </span>
              </div>
            </div>
          ))}
        </div>
      </LaptopFrame>
    );
  }

  if (num === '03') {
    return (
      <LaptopFrame url="app.xobiyaerp.com/sales">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Revenue', value: '$842K', note: '+14.8%' },
            { label: 'Margin', value: '31.4%', note: '+2.1 pts' },
            { label: 'Collected', value: '98.2%', note: '11d DSO' },
          ].map((k) => (
            <div key={k.label} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
              <p className="text-[9px] text-slate-500">{k.label}</p>
              <p className="text-sm font-bold font-mono text-slate-900 dark:text-white">{k.value}</p>
              <p className="text-[9px] text-emerald-600 font-semibold">{k.note}</p>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex-1 mt-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span>Recognized Revenue</span>
            <span className="font-mono text-slate-400">H2</span>
          </div>
          <div className="h-24 flex items-end gap-2 mt-2">
            {[40, 56, 50, 72, 84, 96].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={cn(
                  'flex-1 rounded-t',
                  i === 5 ? 'bg-[#FE4E00]' : 'bg-slate-300 dark:bg-slate-700'
                )}
              />
            ))}
          </div>
        </div>
      </LaptopFrame>
    );
  }

  return (
    <LaptopFrame url="app.xobiyaerp.com/security">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-900 dark:text-white">Role Access Matrix</span>
        <span className="text-[10px] font-mono text-slate-400">RBAC</span>
      </div>
      <div className="space-y-1.5 flex-1 flex flex-col justify-center">
        {[
          { role: 'Admin', hr: true, fin: true, proc: true, sales: true },
          { role: 'Manager', hr: true, fin: false, proc: true, sales: true },
          { role: 'Accountant', hr: false, fin: true, proc: true, sales: true },
          { role: 'Sales', hr: false, fin: false, proc: false, sales: true },
          { role: 'Employee', hr: true, fin: false, proc: false, sales: false },
        ].map((r) => (
          <div
            key={r.role}
            className="grid grid-cols-5 items-center px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px]"
          >
            <span className="font-bold text-slate-900 dark:text-white">{r.role}</span>
            {[
              { lbl: 'HR', ok: r.hr },
              { lbl: 'Fin', ok: r.fin },
              { lbl: 'PO', ok: r.proc },
              { lbl: 'CRM', ok: r.sales },
            ].map((cell) => (
              <span key={cell.lbl} className="flex items-center justify-center">
                {cell.ok ? (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold text-[9px]">
                    <Check size={9} strokeWidth={3} />
                    {cell.lbl}
                  </span>
                ) : (
                  <span className="text-slate-300 dark:text-slate-700">—</span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </LaptopFrame>
  );
}

export default function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToStep = (idx: number) => {
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setActiveIndex(idx);
  };

  const current = STEPS[activeIndex];

  return (
    <section
      id="automation"
      className="py-16 lg:py-24 bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div id="security" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="analytics" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Naturally Scrollable Steps */}
          <div className="lg:col-span-5 space-y-16 lg:space-y-28 lg:py-10">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === activeIndex;

              return (
                <div
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  data-step-index={i}
                  className={cn(
                    'transition-opacity duration-500',
                    isActive ? 'opacity-100' : 'lg:opacity-35 hover:opacity-80'
                  )}
                >
                  <div className="flex items-center gap-2.5 mb-5">
                    <div className="w-8 h-8 rounded-full bg-orange-50 dark:bg-orange-950/70 text-[#FE4E00] dark:text-[#FF7438] flex items-center justify-center shrink-0">
                      <Icon size={15} />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                      {step.num}
                    </span>
                    <span className="w-6 h-px bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
                    <span className="text-[11px] font-bold tracking-[0.14em] text-slate-500 dark:text-slate-400">
                      {step.label}
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white leading-[1.12]">
                    {step.title}
                  </h2>

                  <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="mt-6 pl-4 border-l-2 border-slate-200 dark:border-slate-800 space-y-3.5">
                    {step.points.map((pt) => (
                      <div key={pt.title}>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {pt.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {pt.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => navigate(user ? step.route : '/login')}
                      className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#FE4E00]/60 shadow-xs text-xs font-semibold text-slate-900 dark:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
                    >
                      <BrandLogo size="sm" className="w-6 h-6 rounded-full" />
                      <span>{step.ctaLabel}</span>
                      <ArrowRight size={14} className="text-slate-400" />
                    </button>
                  </div>

                  {/* Mobile inline preview */}
                  <div className="mt-8 lg:hidden rounded-2xl bg-[#F3F4F6] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5">
                    <StepMockup num={step.num} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Fixed Sticky Laptop Showcase (Desktop) */}
          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative rounded-3xl bg-[#F3F4F6] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 px-10 py-9 min-h-[420px] flex flex-col justify-between overflow-hidden">
              {/* Top Minimal Header */}
              <div className="relative z-10 flex items-center justify-between mb-6">
                <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 tracking-wider">
                  {current.num} / 0{STEPS.length}
                </span>
                <div className="inline-flex items-center gap-1.5 pl-1 pr-3 py-1 rounded-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                  <BrandLogo size="sm" className="w-5 h-5 rounded-full" />
                  <span className="text-[10px] font-bold tracking-[0.14em] text-slate-700 dark:text-slate-200">
                    {current.label}
                  </span>
                </div>
              </div>

              {/* Clean Watermark Number */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-bold text-[128px] leading-none text-slate-900/[0.04] dark:text-white/[0.04] absolute -bottom-5 left-5 font-mono"
              >
                {current.num}
              </span>

              {/* Smooth Crossfading Laptop Design */}
              <div className="relative z-10 flex-1 flex items-center justify-center pr-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.num}
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                    className="w-full"
                  >
                    <StepMockup num={current.num} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Vertical Pill Pagination */}
              <div
                role="tablist"
                aria-label="Feature steps"
                className="flex flex-col items-center gap-2 absolute right-5 top-1/2 -translate-y-1/2 z-20"
              >
                {STEPS.map((s, i) => {
                  const active = i === activeIndex;
                  return (
                    <button
                      key={s.num}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Jump to step ${s.num}: ${s.title}`}
                      onClick={() => scrollToStep(i)}
                      className={cn(
                        'w-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]',
                        active
                          ? 'h-8 bg-[#FE4E00]'
                          : 'h-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                      )}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
