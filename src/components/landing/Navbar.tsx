import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  Globe,
  Check,
} from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { MEGA_MENUS, type MegaMenuConfig } from '../../data/erpCatalog';
import { useTheme } from '../../lib/ThemeContext';
import { useAuth } from '../../lib/AuthContext';
import { cn } from '../../lib/utils';

interface NavbarProps {
  onOpenDemo: () => void;
}

const MENU_KEYS: MegaMenuConfig['id'][] = ['product', 'solutions', 'industries', 'resources'];

const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', dir: 'ltr' },
  { code: 'am', label: 'AM', name: 'አማርኛ', dir: 'ltr' },
  { code: 'om', label: 'OM', name: 'Afaan Oromoo', dir: 'ltr' },
  { code: 'ti', label: 'TI', name: 'ትግርኛ', dir: 'ltr' },
  { code: 'fr', label: 'FR', name: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'AR', name: 'العربية', dir: 'rtl' },
] as const;

const LANG_STORAGE_KEY = 'xobiya_lang';

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();

  const [activeMenu, setActiveMenu] = useState<MegaMenuConfig['id'] | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [langCode, setLangCode] = useState<string>(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem(LANG_STORAGE_KEY) || 'en';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuConfig['id'] | null>('product');
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const currentLang = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];

  const handleSelectLang = (code: string) => {
    const selected = LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
    setLangCode(selected.code);
    localStorage.setItem(LANG_STORAGE_KEY, selected.code);
    document.documentElement.lang = selected.code;
    document.documentElement.dir = selected.dir;
    setLangOpen(false);
  };

  useEffect(() => {
    document.documentElement.lang = currentLang.code;
    document.documentElement.dir = currentLang.dir;
  }, [currentLang.code, currentLang.dir]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setActiveMenu(null), 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setLangOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      clearCloseTimer();
    };
  }, []);

  const scrollToHref = (href: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (href === '#modules') {
      navigate('/products');
      return;
    }
    if (href === '#pricing') {
      navigate('/pricing');
      return;
    }
    if (href === '#industries') {
      navigate('/industries');
      return;
    }
    if (href === '#automation' || href === '#analytics') {
      navigate('/solutions');
      return;
    }
    if (href === '#integrations' || href === '#faq') {
      navigate('/resources');
      return;
    }
    if (href === '#security') {
      navigate('/about');
      return;
    }
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate(`/${href}`);
      }
    } else {
      navigate(href);
    }
  };

  const currentMega = activeMenu ? MEGA_MENUS[activeMenu] : null;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00] rounded-md p-1"
        >
          <BrandLogo />
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold tracking-tight text-lg text-slate-900 dark:text-white">
              Xobiya<span className="text-[#FE4E00] dark:text-[#FF7438]">ERP</span>
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {MENU_KEYS.map((key) => {
            const menu = MEGA_MENUS[key];
            const isOpen = activeMenu === key;
            return (
              <div
                key={key}
                onMouseEnter={() => {
                  clearCloseTimer();
                  setActiveMenu(key);
                }}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-menu-${key}`}
                  onClick={() => setActiveMenu(isOpen ? null : key)}
                  className={cn(
                    'inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]',
                    isOpen
                      ? 'text-[#FE4E00] dark:text-[#FF7438] bg-orange-50/70 dark:bg-orange-950/50'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                  )}
                >
                  {menu.label}
                  <ChevronDown
                    size={14}
                    className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
                  />
                </button>
              </div>
            );
          })}

          <a
            href="/pricing"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('/pricing');
            }}
            className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
          >
            Pricing
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('/about');
            }}
            className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
          >
            About
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Select language"
              onClick={() => {
                setActiveMenu(null);
                setLangOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
            >
              <Globe size={14} className="text-slate-500 dark:text-slate-400" />
              <span>{currentLang.label}</span>
              <ChevronDown
                size={12}
                className={cn('text-slate-400 transition-transform duration-150', langOpen && 'rotate-180')}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Languages"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 mt-2 w-44 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-1.5 z-50"
                >
                  {LANGUAGES.map((lang) => {
                    const selected = lang.code === langCode;
                    return (
                      <li key={lang.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => handleSelectLang(lang.code)}
                          className={cn(
                            'w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer',
                            selected
                              ? 'bg-orange-50 dark:bg-orange-950/60 text-[#D64000] dark:text-[#FF7438] font-semibold'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-slate-400 w-5">{lang.label}</span>
                            <span>{lang.name}</span>
                          </span>
                          {selected && <Check size={13} className="text-[#FE4E00] shrink-0" />}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
            className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
          >
            {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {user ? (
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#FE4E00] hover:bg-[#E04400] text-white text-sm font-semibold transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
            >
              <span>Dashboard</span>
              <span className="w-6 h-6 rounded-full bg-[#0B0B0D] text-white flex items-center justify-center">
                <ArrowRight size={13} />
              </span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="px-3 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="group inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#FE4E00] hover:bg-[#E04400] text-white text-sm font-semibold transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
              >
                <span>Get Started</span>
                <span className="w-6 h-6 rounded-full bg-[#0B0B0D] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={13} />
                </span>
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
            className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      <AnimatePresence>
        {currentMega && (
          <motion.div
            id={`mega-menu-${currentMega.id}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className="hidden lg:block absolute left-0 right-0 top-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-8 py-7 grid grid-cols-12 gap-8">
              {/* Groups */}
              <div className={cn('grid gap-8', currentMega.groups.length > 1 ? 'col-span-8 grid-cols-2' : 'col-span-8 grid-cols-1')}>
                {currentMega.groups.map((group) => (
                  <div key={group.heading}>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                      {group.heading}
                    </p>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToHref(item.href);
                            }}
                            className="group flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]"
                          >
                            <div className="w-9 h-9 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-orange-50 dark:group-hover:bg-orange-950 group-hover:text-[#FE4E00] dark:group-hover:text-[#FF7438] flex items-center justify-center shrink-0 transition-colors">
                              <item.icon size={18} />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#FE4E00] dark:group-hover:text-[#FF7438] transition-colors">
                                  {item.name}
                                </span>
                                {item.badge && (
                                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded bg-orange-50 dark:bg-orange-950 text-[#FE4E00] dark:text-[#FF7438]">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Featured Callout */}
              <div className="col-span-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FE4E00] dark:text-[#FF7438] mb-2">
                    <Sparkles size={13} />
                    Featured
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {currentMega.featured.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {currentMega.featured.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToHref(currentMega.featured.href)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FE4E00] dark:text-[#FF7438] hover:underline cursor-pointer self-start"
                >
                  {currentMega.featured.ctaLabel}
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
              {MENU_KEYS.map((key) => {
                const menu = MEGA_MENUS[key];
                const expanded = mobileExpanded === key;
                return (
                  <div key={key} className="border-b border-slate-100 dark:border-slate-800/80 pb-2">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : key)}
                      className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-slate-900 dark:text-white cursor-pointer"
                    >
                      {menu.label}
                      <ChevronDown
                        size={16}
                        className={cn('text-slate-400 transition-transform', expanded && 'rotate-180')}
                      />
                    </button>
                    {expanded && (
                      <div className="pl-2 pb-2 space-y-1">
                        {menu.groups.flatMap((g) => g.items).map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToHref(item.href);
                            }}
                            className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900"
                          >
                            <item.icon size={16} className="text-[#FE4E00] dark:text-[#FF7438] shrink-0" />
                            <div>
                              <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{item.name}</div>
                              <div className="text-xs text-slate-500 dark:text-slate-400">{item.description}</div>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-col gap-1 pt-1">
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHref('#pricing');
                  }}
                  className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Pricing
                </a>
                <a
                  href="#integrations"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHref('#integrations');
                  }}
                  className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Documentation &amp; API
                </a>
                <a
                  href="#security"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHref('#security');
                  }}
                  className="py-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Security &amp; About
                </a>
              </div>

              {/* Mobile Language Selector */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                  <Globe size={12} /> Language
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelectLang(lang.code)}
                      className={cn(
                        'px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                        lang.code === langCode
                          ? 'bg-[#FE4E00] text-white border-[#FE4E00]'
                          : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                      )}
                    >
                      {lang.label} · {lang.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="btn-primary w-full justify-center flex items-center gap-2"
                  >
                    Open Dashboard
                    <ArrowRight size={15} />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => navigate('/login')}
                      className="btn-primary w-full justify-center flex items-center gap-2"
                    >
                      Get Started
                      <ArrowRight size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenDemo();
                      }}
                      className="btn-secondary w-full"
                    >
                      Request Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/login')}
                      className="w-full py-2 text-sm font-semibold text-slate-600 dark:text-slate-300"
                    >
                      Sign In
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
