import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Layers, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, FinalCtaSection, DemoRequestModal } from '../components/landing/LandingSections';

const PRINCIPLES = [
  {
    num: '01',
    icon: Layers,
    title: 'One connected core',
    description: 'HR, procurement, and sales belong on one relational schema so teams stop reconciling conflicting spreadsheets.',
  },
  {
    num: '02',
    icon: Zap,
    title: 'Built for daily speed',
    description: 'Keyboard-first navigation, instant module switching, and clean screens reduce friction for every employee.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Clear governance',
    description: 'Role-based permissions protect sensitive records while keeping day-to-day approvals fast and transparent.',
  },
];

export default function AboutPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'About | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Learn about the mission and product philosophy behind XobiyaERP.');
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
                <span className="font-semibold text-slate-900 dark:text-white">About</span>
              </nav>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.06] max-w-3xl">
                Software designed for{' '}
                <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">operational clarity.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-[1.65]">
                XobiyaERP brings people management, purchasing, and sales together inside a fast, maintainable workspace—without the complexity of legacy enterprise suites.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#FE4E00] text-sm font-semibold text-slate-900 dark:text-white transition-colors"
                >
                  Explore all modules <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#FE4E00]"
                >
                  Contact our team
                </Link>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-10">
              How we build
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRINCIPLES.map((p) => (
                <div
                  key={p.num}
                  className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-8 min-h-[260px] flex flex-col justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-bold text-slate-500">{p.num}</span>
                    <span className="flex-1 h-px bg-slate-300/80 dark:bg-slate-700" aria-hidden="true" />
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center">
                      <p.icon size={18} />
                    </div>
                  </div>
                  <div className="pt-10">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{p.description}</p>
                  </div>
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
