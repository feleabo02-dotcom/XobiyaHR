import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { BookOpen, Command, ShieldCheck, ArrowRight } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FaqSection, FooterSection, FinalCtaSection, DemoRequestModal } from '../components/landing/LandingSections';

const GUIDES = [
  {
    icon: BookOpen,
    title: 'Getting Started Guide',
    description: 'Configure your MySQL database, run migrations and seeds, and launch your first admin workspace.',
    cta: 'Browse modules',
    to: '/products',
  },
  {
    icon: ShieldCheck,
    title: 'Role & Access Overview',
    description: 'Understand how Admin, Manager, Accountant, Sales, and Employee permissions map to every ERP screen.',
    cta: 'Explore Security',
    to: '/products/financial-reports',
  },
  {
    icon: Command,
    title: 'Keyboard Shortcuts',
    description: 'Press Cmd+K (or Ctrl+K) anywhere in the app to jump directly between modules, search, or toggle dark mode.',
    cta: 'Open Sign In',
    to: '/login',
  },
];

const SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', action: 'Open global command palette' },
  { keys: 'G D', action: 'Go to Dashboard' },
  { keys: 'G W', action: 'Go to Workers directory' },
  { keys: 'G P', action: 'Go to Positions' },
  { keys: 'G A', action: 'Go to Absences' },
  { keys: 'G O', action: 'Go to Procurement' },
];

export default function ResourcesPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Resources & Guides | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Implementation guides, keyboard shortcuts, and frequently asked questions for XobiyaERP.');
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
                <span className="font-semibold text-slate-900 dark:text-white">Resources</span>
              </nav>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.06] max-w-3xl">
                Guides and answers to{' '}
                <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">move faster.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-[1.65]">
                Quick-reference documentation for navigating, deploying, and managing your XobiyaERP workspace.
              </p>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUIDES.map((g) => (
              <div
                key={g.title}
                className="p-7 rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center mb-5">
                    <g.icon size={20} />
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{g.title}</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{g.description}</p>
                </div>
                <Link
                  to={g.to}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D64000] dark:text-[#FF7438] hover:underline"
                >
                  {g.cta} <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-6">
              Keyboard shortcuts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SHORTCUTS.map((sc) => (
                <div
                  key={sc.keys}
                  className="px-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <span className="text-sm text-slate-700 dark:text-slate-300">{sc.action}</span>
                  <kbd className="px-2 py-1 text-xs font-mono font-semibold rounded-md bg-[#F4F5F7] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shrink-0">
                    {sc.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </section>

          <FaqSection />
          <FinalCtaSection onOpenDemo={() => setDemoOpen(true)} />
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
