import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ERP_MODULE_CATEGORIES, type ErpModuleItem } from '../../data/erpCatalog';
import { cn } from '../../lib/utils';
import { ModuleSvgIcon } from './ModuleSvgIcons';

export default function ModuleExplorer() {
  const [selectedSuite, setSelectedSuite] = useState<string>('all');
  const [hoveredMod, setHoveredMod] = useState<ErpModuleItem | null>(null);
  const navigate = useNavigate();

  const allModules = useMemo(() => {
    if (selectedSuite === 'all') {
      return ERP_MODULE_CATEGORIES.flatMap((cat) =>
        cat.modules.map((mod) => ({ ...mod, suiteId: cat.id, suiteLabel: cat.label }))
      );
    }
    const found = ERP_MODULE_CATEGORIES.find((cat) => cat.id === selectedSuite);
    return found ? found.modules.map((mod) => ({ ...mod, suiteId: found.id, suiteLabel: found.label })) : [];
  }, [selectedSuite]);

  const handleOpenModule = (slug: string) => {
    navigate(`/products/${slug}`);
  };

  return (
    <section
      id="modules"
      className="relative py-20 lg:py-24 bg-[#F6F7F9] dark:bg-slate-900/50 border-y border-slate-200/70 dark:border-slate-800/80 overflow-hidden"
    >
      {/* Subtle curved arch top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] h-40 rounded-[100%] bg-white dark:bg-[#0B1120] border-b border-slate-200/60 dark:border-slate-800/60"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Clean Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white leading-[1.12]">
            All your business apps in one place
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Click any module icon to launch its workspace—or filter by suite below.
          </p>

          {/* Compact Suite Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSuite('all')}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer',
                selectedSuite === 'all'
                  ? 'bg-[#FE4E00] text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-700'
              )}
            >
              All Apps (24)
            </button>
            {ERP_MODULE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSuite(cat.id)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer',
                  selectedSuite === cat.id
                    ? 'bg-[#FE4E00] text-white shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-700'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6-Column Clean App Icon Tile Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-5 gap-y-8 justify-items-center">
          {allModules.map((mod, idx) => (
            <motion.button
              key={mod.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.25) }}
              whileHover={{ y: -4 }}
              onMouseEnter={() => setHoveredMod(mod)}
              onFocus={() => setHoveredMod(mod)}
              onMouseLeave={() => setHoveredMod(null)}
              onClick={() => handleOpenModule(mod.id)}
              className="group flex flex-col items-center text-center w-24 cursor-pointer focus-visible:outline-none"
            >
              {/* White Rounded-Square App Tile */}
              <div className="w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-[0_6px_18px_rgba(15,23,42,0.06)] group-hover:shadow-[0_14px_28px_rgba(254,78,0,0.14)] group-hover:border-[#FE4E00]/40 group-focus-visible:ring-2 group-focus-visible:ring-[#FE4E00] flex items-center justify-center transition-all duration-200">
                <div className="transition-transform duration-200 group-hover:scale-110">
                  <ModuleSvgIcon id={mod.id} />
                </div>
              </div>

              {/* Short Module Name */}
              <span className="mt-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-[#D64000] dark:group-hover:text-[#FF7438] transition-colors leading-tight">
                {mod.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Bottom Description / Action Strip */}
        <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left min-h-[20px]">
            {hoveredMod ? (
              <>
                <span className="font-semibold text-slate-900 dark:text-white">{hoveredMod.name}:</span>{' '}
                {hoveredMod.description}
              </>
            ) : (
              'Every app shares one unified MySQL database—zero manual syncing.'
            )}
          </p>

          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D64000] dark:text-[#FF7438] hover:text-[#FE4E00] cursor-pointer shrink-0"
          >
            <span>View all Apps</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
