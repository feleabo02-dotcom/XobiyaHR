import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  Clock,
  Sun,
  Moon,
  ExternalLink,
  LogOut,
  Command,
  CornerDownLeft,
} from 'lucide-react';
import { APP_NAV_ITEMS, type AppNavItem } from '../../data/erpCatalog';
import { useTheme } from '../../lib/ThemeContext';
import { useAuth } from '../../lib/AuthContext';
import { cn } from '../../lib/utils';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  recentIds: string[];
}

interface PaletteAction {
  id: string;
  label: string;
  description: string;
  category: 'Recent' | 'Modules' | 'Quick Actions';
  shortcut?: string;
  icon: AppNavItem['icon'];
  onSelect: () => void;
}

export default function CommandPalette({ open, onClose, recentIds }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const permittedItems = useMemo(() => {
    const role = user?.role?.toLowerCase() || 'employee';
    return APP_NAV_ITEMS.filter((item) => !item.roles || role === 'admin' || item.roles.includes(role));
  }, [user?.role]);

  const actions = useMemo<PaletteAction[]>(() => {
    const q = query.trim().toLowerCase();

    const recentActions: PaletteAction[] = recentIds
      .map((id) => permittedItems.find((item) => item.id === id))
      .filter((item): item is AppNavItem => Boolean(item))
      .map((item) => ({
        id: `recent-${item.id}`,
        label: item.label,
        description: item.description,
        category: 'Recent',
        shortcut: item.shortcut,
        icon: Clock,
        onSelect: () => {
          navigate(item.path);
          onClose();
        },
      }));

    const moduleActions: PaletteAction[] = permittedItems.map((item) => ({
      id: `mod-${item.id}`,
      label: item.label,
      description: item.description,
      category: 'Modules',
      shortcut: item.shortcut,
      icon: item.icon,
      onSelect: () => {
        navigate(item.path);
        onClose();
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'action-theme',
        label: `Switch to ${resolvedTheme === 'dark' ? 'Light' : 'Dark'} Theme`,
        description: 'Toggle workspace color appearance',
        category: 'Quick Actions',
        shortcut: 'T',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-landing',
        label: 'View Marketing Site',
        description: 'Open public XobiyaERP landing page',
        category: 'Quick Actions',
        icon: ExternalLink,
        onSelect: () => {
          navigate('/');
          onClose();
        },
      },
      {
        id: 'action-logout',
        label: 'Exit System',
        description: 'Sign out of current ERP session',
        category: 'Quick Actions',
        icon: LogOut,
        onSelect: () => {
          logout();
          navigate('/');
          onClose();
        },
      },
    ];

    const all = [...(q ? [] : recentActions), ...moduleActions, ...quickActions];
    if (!q) return all;

    return all.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [query, recentIds, permittedItems, resolvedTheme, toggleTheme, navigate, logout, onClose]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (actions.length ? (prev - 1 + actions.length) % actions.length : 0));
      } else if (e.key === 'Enter' && actions[selectedIndex]) {
        e.preventDefault();
        actions[selectedIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, actions, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<PaletteAction['category'], PaletteAction[]>();
    actions.forEach((a) => {
      const list = map.get(a.category) || [];
      list.push(a);
      map.set(a.category, list);
    });
    return Array.from(map.entries());
  }, [actions]);

  let flatIdx = -1;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Global command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15 }}
            className="relative z-10 w-full max-w-xl rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search size={18} className="text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules, pages, or quick actions..."
                aria-label="Search modules and commands"
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div role="listbox" className="max-h-80 overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching modules or actions for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([category, items]) => (
                  <div key={category}>
                    <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                      {category}
                    </div>
                    <div className="space-y-0.5">
                      {items.map((item) => {
                        flatIdx += 1;
                        const currentIdx = flatIdx;
                        const isSelected = currentIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onMouseEnter={() => setSelectedIndex(currentIdx)}
                            onClick={item.onSelect}
                            className={cn(
                              'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer',
                              isSelected
                                ? 'bg-orange-50 dark:bg-orange-950/70 text-[#D64000] dark:text-orange-200'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <item.icon
                                size={16}
                                className={isSelected ? 'text-[#FE4E00] dark:text-[#FF7438] shrink-0' : 'text-slate-400 shrink-0'}
                              />
                              <div className="min-w-0">
                                <div className="text-sm font-semibold truncate">{item.label}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {item.description}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {item.shortcut && (
                                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
                                  {item.shortcut}
                                </kbd>
                              )}
                              <ArrowRight size={14} className={cn('opacity-0 transition-opacity', isSelected && 'opacity-100')} />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft size={12} /> Select
                </span>
                <span>↑↓ Navigate</span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono">
                <Command size={11} />K
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
