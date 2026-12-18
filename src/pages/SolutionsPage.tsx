import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ArrowRight, Users, BadgeDollarSign, ShoppingCart, TrendingUp, Globe, Check } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, FinalCtaSection, DemoRequestModal } from '../components/landing/LandingSections';
import { ModuleSvgIcon } from '../components/landing/ModuleSvgIcons';

const SOLUTIONS = [
  {
    id: 'people',
    icon: Users,
    title: 'People & Talent Teams',
    description: 'Centralize employee records, hiring requisitions, positions, and leave approvals so HR spends less time chasing spreadsheets.',
    outcomes: ['Unified worker directory and org seats', 'Structured hiring approvals', 'Self-service time-off workflows'],
    modules: [
      { slug: 'employees', name: 'Employees' },
      { slug: 'recruitment', name: 'Recruitment' },
      { slug: 'time-off', name: 'Time Off' },
      { slug: 'attendance', name: 'Attendance' },
    ],
  },
  {
    id: 'finance',
    icon: BadgeDollarSign,
    title: 'Finance & Controlling',
    description: 'Keep payroll inputs, vendor purchase orders, and sales revenue connected on one relational core for faster, cleaner closes.',
    outcomes: ['Committed spend visible before invoices arrive', 'Order-linked invoicing and status tracking', 'Live KPI dashboards with tabular figures'],
    modules: [
      { slug: 'accounting', name: 'Accounting' },
      { slug: 'invoicing', name: 'Invoicing' },
      { slug: 'expenses', name: 'Expenses' },
      { slug: 'financial-reports', name: 'Financial Reports' },
    ],
  },
  {
    id: 'operations',
    icon: ShoppingCart,
    title: 'Procurement & Operations',
    description: 'Standardize supplier catalogs, purchase order approvals, incoming receipts, and employee asset custody in one workspace.',
    outcomes: ['Approved vendor directory and PO statuses', 'Clear inbound and outbound coordination', 'Equipment linked directly to active workers'],
    modules: [
      { slug: 'purchase', name: 'Purchase' },
      { slug: 'inventory', name: 'Inventory' },
      { slug: 'logistics', name: 'Logistics' },
      { slug: 'assets', name: 'Assets' },
    ],
  },
];

const STAGES = [
  {
    num: '01',
    icon: TrendingUp,
    title: 'Growing Organizations',
    description: 'Start with core HR, positions, and absences in days—then turn on procurement and sales as your departments expand without migrating data.',
  },
  {
    num: '02',
    icon: Globe,
    title: 'Multi-Department Enterprises',
    description: 'Coordinate operations across HR, Finance, Sales, and Supply Chain with strict role-based access control and audit-friendly workflows.',
  },
];

export default function SolutionsPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Solutions by Team | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Discover how XobiyaERP supports HR, Finance, Procurement, and Operations teams inside one unified workspace.');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1">
          <section className="border-b border-slate-200/80 dark:border-slate-800/80 py-16 lg:py-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
                <Link to="/" className="hover:text-[#FE4E00]">Home</Link>
                <span>/</span>
                <span className="font-semibold text-slate-900 dark:text-white">Solutions</span>
              </nav>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.06] max-w-3xl">
                Built for every department that{' '}
                <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">runs the business.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-[1.65]">
                Whether you lead People, Finance, or Operations, XobiyaERP gives your team focused workflows backed by one shared database.
              </p>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
            {SOLUTIONS.map((sol, idx) => (
              <div
                key={sol.id}
                className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center">
                      <sol.icon size={18} />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500">0{idx + 1}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sol.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {sol.outcomes.map((o) => (
                      <li key={o} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                        <Check size={15} className="text-[#FE4E00] shrink-0" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
                  {sol.modules.map((m) => (
                    <Link
                      key={m.slug}
                      to={`/products/${m.slug}`}
                      className="group p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-[#FE4E00]/50 transition-all flex items-center gap-3"
                    >
                      <div className="w-11 h-11 rounded-xl bg-[#F4F5F7] dark:bg-slate-900 flex items-center justify-center shrink-0">
                        <ModuleSvgIcon id={m.slug} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FE4E00] truncate">
                          {m.name}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          Explore <ArrowRight size={11} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="bg-slate-50/70 dark:bg-slate-900/30 border-y border-slate-200/80 dark:border-slate-800/80 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {STAGES.map((st) => (
                <div key={st.num} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-bold text-[#FE4E00]">{st.num}</span>
                    <st.icon size={18} className="text-slate-400" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{st.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{st.description}</p>
                </div>
              ))}
            </div>
          </section>

          <FinalCtaSection onOpenDemo={() => setDemoOpen(true)} />
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
