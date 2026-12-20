import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Factory, Briefcase, Truck, Building2, Check, ArrowRight } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, FinalCtaSection, DemoRequestModal } from '../components/landing/LandingSections';
import { ModuleSvgIcon } from '../components/landing/ModuleSvgIcons';

const SECTORS = [
  {
    num: '01',
    icon: Factory,
    name: 'Manufacturing',
    headline: 'Coordinate operators, materials, and schedules',
    description: 'Keep shop-floor staffing aligned with approved leave and incoming vendor purchase orders so production runs stay predictable.',
    points: ['Leave-aware shift assignments', 'Supplier PO tracking for materials', 'Equipment custody linked to crews'],
    modules: ['attendance', 'inventory', 'purchase', 'manufacturing'],
  },
  {
    num: '02',
    icon: Briefcase,
    name: 'Professional Services',
    headline: 'Staff projects cleanly and bill with clarity',
    description: 'Match available talent to active initiatives, manage client accounts, and turn confirmed sales orders into timely invoices.',
    points: ['Project staffing aligned with leave', 'Customer order history in one view', 'Clean billing and AR visibility'],
    modules: ['employees', 'projects', 'sales', 'invoicing'],
  },
  {
    num: '03',
    icon: Truck,
    name: 'Retail & Distribution',
    headline: 'Keep purchasing, stock, and fulfillment connected',
    description: 'Synchronize supplier receipts with customer orders so operations teams track inbound and outbound movement without guesswork.',
    points: ['Verified supplier catalog', 'Inbound PO to receiving status', 'Sales-to-delivery visibility'],
    modules: ['purchase', 'inventory', 'logistics', 'crm'],
  },
  {
    num: '04',
    icon: Building2,
    name: 'Technology & SaaS',
    headline: 'Scale headcount and operations with discipline',
    description: 'Approve hiring requisitions against open positions, issue laptops cleanly, and manage customer renewals in one place.',
    points: ['Structured hiring requisitions', 'IT asset custody per employee', 'Role-scoped access governance'],
    modules: ['recruitment', 'assets', 'employees', 'financial-reports'],
  },
];

export default function IndustriesPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Industries | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Explore how XobiyaERP supports Manufacturing, Professional Services, Retail & Distribution, and Technology organizations.');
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
                <span className="font-semibold text-slate-900 dark:text-white">Industries</span>
              </nav>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.06] max-w-3xl">
                Configured for how your industry{' '}
                <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">actually works.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-[1.65]">
                Practical ERP workflows tailored for manufacturing, services, distribution, and growing technology teams.
              </p>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECTORS.map((sec) => (
              <div
                key={sec.num}
                className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-7">
                    <span className="text-xs font-mono font-bold text-slate-500">{sec.num}</span>
                    <span className="flex-1 h-px bg-slate-300/80 dark:bg-slate-700" aria-hidden="true" />
                    <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center">
                      <sec.icon size={19} strokeWidth={1.8} />
                    </div>
                  </div>
                  <p className="text-xs font-bold text-[#D64000] dark:text-[#FF7438]">{sec.name}</p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">
                    {sec.headline}
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {sec.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {sec.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
                        <Check size={15} className="text-[#FE4E00] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-300/60 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    {sec.modules.map((slug) => (
                      <Link
                        key={slug}
                        to={`/products/${slug}`}
                        title={`Explore ${slug}`}
                        className="w-10 h-10 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 hover:border-[#FE4E00] flex items-center justify-center transition-colors"
                      >
                        <ModuleSvgIcon id={slug} />
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#FE4E00]"
                  >
                    View modules <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </section>

          <FinalCtaSection onOpenDemo={() => setDemoOpen(true)} />
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
