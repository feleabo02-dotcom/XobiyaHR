import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, DemoRequestModal } from '../components/landing/LandingSections';
import { ModuleSvgIcon } from '../components/landing/ModuleSvgIcons';
import { MODULE_PAGES } from '../data/modulePagesData';
import { ERP_MODULE_CATEGORIES } from '../data/erpCatalog';
import { cn } from '../lib/utils';

export default function ProductsOverviewPage() {
  const [selectedSuite, setSelectedSuite] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'All ERP Modules | XobiyaERP';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore all 24 XobiyaERP modules across Human Resources, Finance, Sales & CRM, Operations, and Productivity.'
      );
    }
  }, []);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODULE_PAGES.filter((m) => {
      const suiteOk = selectedSuite === 'all' || m.suiteId === selectedSuite;
      const queryOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.headline.toLowerCase().includes(q) ||
        m.subheadline.toLowerCase().includes(q) ||
        m.suiteLabel.toLowerCase().includes(q);
      return suiteOk && queryOk;
    });
  }, [selectedSuite, query]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1">
          {/* Header */}
          <section className="bg-white dark:bg-[#0B1120] border-b border-slate-200/80 dark:border-slate-800/80 py-16 lg:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-5 flex items-center gap-2">
                  <Link to="/" className="hover:text-[#FE4E00] transition-colors">Home</Link>
                  <span>/</span>
                  <span className="font-semibold text-slate-900 dark:text-white">Products</span>
                </nav>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.08]">
                  Every module your organization needs,{' '}
                  <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">connected.</span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-[1.65] max-w-2xl">
                  Browse all 24 XobiyaERP modules across HR, Finance, Sales &amp; CRM, Operations, and Productivity. Open any module to explore its features, workflow, and benefits.
                </p>
              </div>

              {/* Search & Suite Filters */}
              <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSuite('all')}
                    className={cn(
                      'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer',
                      selectedSuite === 'all'
                        ? 'bg-[#FE4E00] text-white'
                        : 'bg-[#F4F5F7] dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#FE4E00]/50'
                    )}
                  >
                    All Modules ({MODULE_PAGES.length})
                  </button>
                  {ERP_MODULE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedSuite(cat.id)}
                      className={cn(
                        'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer',
                        selectedSuite === cat.id
                          ? 'bg-[#FE4E00] text-white'
                          : 'bg-[#F4F5F7] dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#FE4E00]/50'
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search modules..."
                    aria-label="Search ERP modules"
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FE4E00] focus:ring-2 focus:ring-[#FE4E00]/20"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Module Grid */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            {filteredModules.length === 0 ? (
              <div className="py-16 text-center text-slate-500 dark:text-slate-400">
                No modules match &ldquo;{query}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredModules.map((mod, idx) => (
                  <motion.div
                    key={mod.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.24) }}
                  >
                    <Link
                      to={`/products/${mod.slug}`}
                      className="group h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#FE4E00]/50 hover:shadow-md transition-all flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-14 h-14 rounded-2xl bg-[#F4F5F7] dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 flex items-center justify-center shrink-0">
                            <ModuleSvgIcon id={mod.slug} />
                          </div>
                          <span
                            className={cn(
                              'px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider',
                              mod.status === 'live'
                                ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            )}
                          >
                            {mod.status === 'live' ? 'Live' : 'Connected'}
                          </span>
                        </div>

                        <p className="mt-4 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                          {mod.suiteLabel}
                        </p>
                        <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FE4E00] transition-colors">
                          {mod.name}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                          {mod.subheadline}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#D64000] dark:text-[#FF7438]">
                        <span>Explore {mod.name}</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
