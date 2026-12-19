import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Users,
  DollarSign,
  ShoppingCart,
  CheckCircle2,
  TrendingUp,
  Search,
  Activity,
  Clock,
} from 'lucide-react';
import { useAuth } from '../../lib/AuthContext';
import { cn } from '../../lib/utils';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

type PreviewTabId = 'workforce' | 'finance' | 'operations';

const PREVIEW_TABS: {
  id: PreviewTabId;
  label: string;
  icon: typeof Users;
  kpis: { label: string; value: string; delta: string; positive?: boolean }[];
  rows: { title: string; subtitle: string; status: string; tone: string }[];
  chartTitle: string;
  bars: number[];
}[] = [
  {
    id: 'workforce',
    label: 'Workforce & HR',
    icon: Users,
    kpis: [
      { label: 'Active Headcount', value: '1,284', delta: '+4.2% QoQ', positive: true },
      { label: 'Open Requisitions', value: '18', delta: '6 final stage', positive: true },
      { label: 'Leave Utilization', value: '96.4%', delta: '3 pending', positive: true },
    ],
    chartTitle: 'Department Capacity & Staffing Index',
    bars: [62, 78, 85, 71, 92, 88, 95],
    rows: [
      { title: 'Senior Systems Engineer', subtitle: 'Platform Infrastructure · REQ-204', status: 'Offer Accepted', tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
      { title: 'Payroll Cycle — Dec 2026', subtitle: '4 Entities · 1,284 Workers', status: 'GL Posted', tone: 'bg-orange-50 text-[#D64000] dark:bg-orange-950 dark:text-[#FF8A57]' },
      { title: 'Annual Leave Request', subtitle: 'Engineering · 4 Days', status: 'Approved', tone: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance & Sales',
    icon: DollarSign,
    kpis: [
      { label: 'Monthly Recurring', value: '$842.5K', delta: '+14.8% YoY', positive: true },
      { label: 'AR Collection Rate', value: '98.2%', delta: '11 days DSO', positive: true },
      { label: 'Operating Margin', value: '31.4%', delta: '+2.1 pts', positive: true },
    ],
    chartTitle: 'Recognized Revenue vs. Labor Cost',
    bars: [54, 68, 72, 80, 84, 91, 98],
    rows: [
      { title: 'INV-9042 · Meridian Logistics', subtitle: 'Enterprise Annual Renewal · $48,000', status: 'Paid', tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
      { title: 'SO-3118 · Atlas Manufacturing', subtitle: '120 Seats + Supply Chain Add-on', status: 'Fulfilled', tone: 'bg-orange-50 text-[#D64000] dark:bg-orange-950 dark:text-[#FF8A57]' },
      { title: 'Month-End Close Checklist', subtitle: 'Automated Bank & Payroll Recon', status: '94% Ready', tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
    ],
  },
  {
    id: 'operations',
    label: 'Supply Chain & Ops',
    icon: ShoppingCart,
    kpis: [
      { label: 'Active Purchase Orders', value: '42', delta: '$194K committed', positive: true },
      { label: 'On-Time Receipt', value: '97.8%', delta: '12 verified vendors', positive: true },
      { label: 'Assets Assigned', value: '1,140', delta: '99.1% tracked', positive: true },
    ],
    chartTitle: 'Procurement Throughput & Fulfillment',
    bars: [70, 64, 79, 86, 82, 90, 94],
    rows: [
      { title: 'PO-4821 · Workstations Batch', subtitle: 'IT Onboarding Provisioning · 24 Units', status: 'Received', tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' },
      { title: 'PO-4825 · Warehouse Automation', subtitle: '3-Way Match Verified', status: 'In Transit', tone: 'bg-orange-50 text-[#D64000] dark:bg-orange-950 dark:text-[#FF8A57]' },
      { title: 'Asset Audit · EMEA Hub', subtitle: 'Custody Linked to Worker ID', status: 'Compliant', tone: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
    ],
  },
];

export default function HeroSection({ onOpenDemo }: HeroSectionProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<PreviewTabId>('workforce');

  const currentTab = PREVIEW_TABS.find((t) => t.id === activeTab) || PREVIEW_TABS[0];

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.08]"
          >
            One operational core for{' '}
            <span className="text-[#FE4E00] dark:text-[#FF7438]">people, finance, and supply chain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-[1.65]"
          >
            XobiyaERP unifies workforce management, requisitions, procurement, CRM, and financial control in a single high-speed workspace—eliminating spreadsheet drift and brittle point-tool integrations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => navigate(user ? '/dashboard' : '/login')}
              className="btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
            >
              {user ? 'Open Live Workspace' : 'Start Free Workspace'}
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="btn-secondary px-6 py-3 text-sm"
            >
              Request Enterprise Demo
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              Role-based access control
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              Multi-entity MySQL cluster
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
              Deploy in minutes
            </span>
          </motion.div>
        </div>

        {/* Interactive ERP Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26 }}
          className="mt-14 relative max-w-5xl mx-auto"
        >
          {/* Floating Telemetry Pill (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg absolute -top-5 -right-4 z-10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">Payroll → GL Sync</span>
            <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">Balanced</span>
          </div>

          <div className="hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg absolute -bottom-4 -left-4 z-10">
            <Activity size={15} className="text-[#FE4E00] dark:text-[#FF7438]" />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">99.98% Uptime SLA</span>
            <span className="text-[11px] font-mono text-slate-400">12ms API</span>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
            {/* Browser/App Top Chrome */}
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  app.xobiyaerp.com/dashboard
                </span>
              </div>

              {/* Interactive Module Switcher Tabs */}
              <div role="tablist" aria-label="Interactive ERP preview views" className="flex items-center gap-1 bg-slate-200/70 dark:bg-slate-800 p-1 rounded-lg">
                {PREVIEW_TABS.map((tab) => {
                  const selected = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer',
                        selected
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      <tab.icon size={13} />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-400">
                <Search size={12} />
                <span>Quick Jump</span>
                <kbd className="font-mono text-[10px] px-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">⌘K</kbd>
              </div>
            </div>

            {/* Preview Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="p-5 sm:p-6 space-y-5"
              >
                {/* KPI Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {currentTab.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {kpi.label}
                      </div>
                      <div className="mt-1.5 flex items-baseline justify-between gap-2">
                        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-mono tabular-nums">
                          {kpi.value}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <TrendingUp size={12} />
                          {kpi.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Split: Bar Chart + Live Activity Table */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-5 p-4 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/40 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {currentTab.chartTitle}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">LIVE</span>
                    </div>
                    <div className="h-32 flex items-end gap-2 pt-2">
                      {currentTab.bars.map((height, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.4, delay: idx * 0.04 }}
                            className={cn(
                              'w-full rounded-t',
                              idx === currentTab.bars.length - 1
                                ? 'bg-[#FE4E00] dark:bg-orange-500'
                                : 'bg-orange-200 dark:bg-orange-900/70'
                            )}
                          />
                          <span className="text-[10px] font-mono text-slate-400">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 rounded-lg border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-950/40">
                    {currentTab.rows.map((row) => (
                      <div key={row.title} className="px-4 py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {row.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                            <Clock size={11} />
                            <span className="truncate">{row.subtitle}</span>
                          </div>
                        </div>
                        <span className={cn('px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0', row.tone)}>
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
