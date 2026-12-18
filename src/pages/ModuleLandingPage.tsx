import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  AlertCircle,
  Layers,
  Workflow,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, DemoRequestModal } from '../components/landing/LandingSections';
import { ModuleSvgIcon } from '../components/landing/ModuleSvgIcons';
import BrandLogo from '../components/BrandLogo';
import { getModulePageBySlug } from '../data/modulePagesData';
import { useAuth } from '../lib/AuthContext';
import { cn } from '../lib/utils';

export default function ModuleLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [demoOpen, setDemoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewTab, setPreviewTab] = useState<'overview' | 'workflow'>('overview');

  const mod = slug ? getModulePageBySlug(slug) : undefined;

  useEffect(() => {
    if (!mod) return;
    window.scrollTo(0, 0);
    setOpenFaq(0);
    setPreviewTab('overview');
    document.title = mod.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', mod.seoDescription);
    }
  }, [mod]);

  if (!mod) {
    return <Navigate to="/products" replace />;
  }

  const connectedModules = mod.connectedSlugs
    .map((s) => getModulePageBySlug(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const handlePrimaryCta = () => {
    navigate(user ? mod.appRoute : '/login');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1">
          {/* 1. Editorial Hero */}
          <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0B1120]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="text-xs text-slate-500 dark:text-slate-400 mb-10 flex flex-wrap items-center justify-center gap-2"
              >
                <Link to="/" className="hover:text-[#FE4E00] transition-colors">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to="/products" className="hover:text-[#FE4E00] transition-colors">Products</Link>
                <span aria-hidden="true">/</span>
                <span>{mod.suiteLabel}</span>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-slate-900 dark:text-white">{mod.name}</span>
              </nav>

              {/* Centered Editorial Copy */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto text-center"
              >
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-center shadow-xs">
                    <ModuleSvgIcon id={mod.slug} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{mod.name}</span>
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
                    <span className="text-xs text-slate-500 dark:text-slate-400">{mod.suiteLabel}</span>
                  </div>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] text-slate-900 dark:text-white leading-[1.06]">
                  {mod.headline}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-[1.65]">
                  {mod.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#FE4E00] hover:bg-[#E04400] text-white text-sm font-semibold transition-all shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
                  >
                    <span>{user ? `Open ${mod.name}` : `Start with ${mod.name}`}</span>
                    <span className="w-8 h-8 rounded-full bg-[#0B0B0D] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={15} />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className="px-6 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-[#FE4E00] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Request a Demo
                  </button>
                </div>
              </motion.div>

              {/* Wide Interactive Laptop Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-14 max-w-4xl mx-auto"
              >
                <div className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 sm:p-7">
                  {/* Screen Lid */}
                  <div className="rounded-t-2xl bg-white dark:bg-slate-950 border-[6px] border-b-0 border-slate-900 dark:border-slate-700 shadow-[0_24px_56px_rgba(15,23,42,0.16)] overflow-hidden">
                    {/* Browser Chrome */}
                    <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span className="ml-2 text-[11px] font-mono text-slate-400">
                          app.xobiyaerp.com{mod.appRoute}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 p-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800">
                        {(['overview', 'workflow'] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setPreviewTab(tab)}
                            className={cn(
                              'px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-all cursor-pointer',
                              previewTab === tab
                                ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-400'
                            )}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* App Body */}
                    <div className="flex min-h-[270px]">
                      <div className="hidden sm:flex w-14 flex-col items-center py-4 gap-3 bg-slate-900 shrink-0">
                        <BrandLogo size="sm" className="w-7 h-7 rounded-lg" />
                        <div className="w-6 h-6 rounded-md bg-white/15" />
                        <div className="w-6 h-6 rounded-md bg-white/5" />
                        <div className="w-6 h-6 rounded-md bg-white/5" />
                        <div className="w-6 h-6 rounded-md bg-white/5" />
                      </div>

                      <div className="flex-1 p-5 sm:p-6 bg-white dark:bg-slate-950">
                        <AnimatePresence mode="wait">
                          {previewTab === 'overview' ? (
                            <motion.div
                              key="overview"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                              className="space-y-5"
                            >
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {mod.kpis.map((k) => (
                                  <div
                                    key={k.label}
                                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
                                  >
                                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{k.label}</p>
                                    <div className="mt-1 flex items-baseline justify-between gap-2">
                                      <span className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                                        {k.value}
                                      </span>
                                      <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                                        {k.note}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                                {mod.previewRows.map((r) => (
                                  <div
                                    key={r.title}
                                    className="px-4 py-3 flex items-center justify-between gap-3"
                                  >
                                    <div className="min-w-0">
                                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                                        {r.title}
                                      </p>
                                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                        {r.meta}
                                      </p>
                                    </div>
                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                                      {r.badge}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="workflow"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                              className="space-y-3"
                            >
                              {mod.workflow.map((w) => (
                                <div
                                  key={w.step}
                                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
                                >
                                  <span className="w-8 h-8 rounded-full bg-[#FE4E00] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0">
                                    {w.step}
                                  </span>
                                  <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">{w.title}</p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{w.description}</p>
                                  </div>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                  {/* Laptop Base */}
                  <div className="relative h-3 -mx-2 rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-800 shadow-md">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 rounded-b-md bg-slate-500/40 dark:bg-slate-900/60" />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. Tall Editorial Problem Cards */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.1] mb-10 max-w-2xl">
              Built to remove the friction in{' '}
              <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">{mod.name.toLowerCase()}.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mod.problems.map((p, idx) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-8 min-h-[250px] flex flex-col justify-between"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                      0{idx + 1}
                    </span>
                    <span className="flex-1 h-px bg-slate-300/80 dark:bg-slate-700" aria-hidden="true" />
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center shrink-0">
                      <AlertCircle size={18} strokeWidth={1.8} />
                    </div>
                  </div>
                  <div className="pt-10">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 3. Key Capabilities */}
          <section className="bg-slate-50/70 dark:bg-slate-900/30 border-y border-slate-200/80 dark:border-slate-800/80 py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white">
                  What you can do with {mod.name}
                </h2>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D64000] dark:text-[#FF7438] hover:underline shrink-0"
                >
                  All 24 modules <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {mod.features.map((f, idx) => (
                  <div
                    key={f.title}
                    className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#FE4E00]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-mono font-bold text-[#FE4E00]">0{idx + 1}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-50 dark:bg-orange-950/60 text-[#D64000] dark:text-[#FF7438]">
                        {f.benefit}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Horizontal Workflow + Inverted Outcomes Card */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-10">
                How it flows
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mod.workflow.map((w, idx) => (
                  <div
                    key={w.step}
                    className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-8 h-8 rounded-full bg-slate-900 dark:bg-[#FE4E00] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {w.step}
                      </span>
                      {idx < mod.workflow.length - 1 && (
                        <span className="hidden md:block flex-1 h-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{w.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes Strip */}
            <div className="rounded-3xl bg-[#0F172A] dark:bg-slate-950 text-white border border-slate-800 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em]">
                  Practical outcomes for your team
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Built on one relational core so your updates flow cleanly across departments.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {mod.outcomes.map((o, i) => {
                  const Icons = [Layers, Workflow, ShieldCheck];
                  const Icon = Icons[i % Icons.length];
                  return (
                    <div key={o} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <Icon size={18} className="text-[#FF7438] mb-3" />
                      <p className="text-xs font-medium text-slate-200 leading-relaxed">{o}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5. Connected Modules */}
          <section className="bg-[#F4F5F7] dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800/80 py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-8">
                Works seamlessly with
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {connectedModules.map((cm) => (
                  <Link
                    key={cm.slug}
                    to={`/products/${cm.slug}`}
                    className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-[#FE4E00]/50 hover:shadow-sm transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-[#F4F5F7] dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 flex items-center justify-center shrink-0">
                        <ModuleSvgIcon id={cm.slug} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{cm.suiteLabel}</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#FE4E00] truncate">
                          {cm.name}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-300 group-hover:text-[#FE4E00] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 6. FAQ */}
          <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white text-center mb-10">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {mod.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00] rounded-sm"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">{faq.q}</span>
                      <ChevronDown size={16} className={cn('text-slate-400 shrink-0 transition-transform', open && 'rotate-180')} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. Separated Dark Conversion CTA */}
          <section className="px-4 sm:px-6 lg:px-8 pb-20">
            <div className="relative overflow-hidden max-w-6xl mx-auto rounded-3xl bg-[#0B0B0D] text-white border border-slate-800 shadow-[0_28px_60px_rgba(15,23,42,0.18)] px-6 sm:px-10 py-16 sm:py-20 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <div className="relative">
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] max-w-2xl mx-auto">
                  {mod.ctaTitle}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-lg mx-auto">
                  {mod.ctaSubtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#FE4E00] hover:bg-[#E04400] text-white text-sm font-semibold transition-all cursor-pointer"
                  >
                    <span>{user ? `Open ${mod.name}` : 'Get started free'}</span>
                    <span className="w-8 h-8 rounded-full bg-[#0B0B0D] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={15} />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoOpen(true)}
                    className="px-5 py-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Request a Demo
                  </button>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-xs text-neutral-400">
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[#FF7438]" /> Role-based access</span>
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-[#FF7438]" /> One connected database</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
