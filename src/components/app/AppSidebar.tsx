import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Star,
  Clock,
  X,
} from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { APP_NAV_GROUPS, APP_NAV_ITEMS, type AppNavItem } from '../../data/erpCatalog';
import { useAuth } from '../../lib/AuthContext';
import { cn } from '../../lib/utils';

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
  recentIds: string[];
}

export default function AppSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  pinnedIds,
  onTogglePin,
  recentIds,
}: AppSidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [filter, setFilter] = useState('');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    overview: true,
    hr: true,
    operations: true,
  });

  const userRole = user?.role?.toLowerCase() || 'employee';

  const permittedItems = useMemo(() => {
    return APP_NAV_ITEMS.filter(
      (item) => !item.roles || userRole === 'admin' || item.roles.includes(userRole)
    );
  }, [userRole]);

  const filteredItems = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return permittedItems;
    return permittedItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [filter, permittedItems]);

  const pinnedItems = useMemo(
    () =>
      pinnedIds
        .map((id) => permittedItems.find((i) => i.id === id))
        .filter((i): i is AppNavItem => Boolean(i)),
    [pinnedIds, permittedItems]
  );

  const recentItems = useMemo(
    () =>
      recentIds
        .filter((id) => !pinnedIds.includes(id))
        .slice(0, 3)
        .map((id) => permittedItems.find((i) => i.id === id))
        .filter((i): i is AppNavItem => Boolean(i)),
    [recentIds, pinnedIds, permittedItems]
  );

  const handleNavigate = (path: string) => {
    navigate(path);
    onCloseMobile();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const renderNavItem = (item: AppNavItem, isCollapsed: boolean) => {
    const active = location.pathname === item.path;
    const isPinned = pinnedIds.includes(item.id);

    return (
      <div key={item.id} className="relative group/item flex items-center">
        <button
          type="button"
          onClick={() => handleNavigate(item.path)}
          title={isCollapsed ? `${item.label} — ${item.description}` : undefined}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 text-sm transition-all rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]',
            isCollapsed && 'justify-center px-0',
            active
              ? 'bg-[#FE4E00] text-white shadow-sm'
              : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
          )}
        >
          <item.icon size={18} className="shrink-0" />
          {!isCollapsed && (
            <span className="font-medium truncate flex-1 text-left">{item.label}</span>
          )}
        </button>

        {!isCollapsed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin(item.id);
            }}
            aria-label={isPinned ? `Unpin ${item.label}` : `Pin ${item.label}`}
            className={cn(
              'absolute right-2 p-1 rounded transition-opacity cursor-pointer',
              isPinned
                ? 'opacity-100 text-amber-400 hover:text-amber-300'
                : 'opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100 text-slate-400 hover:text-amber-400'
            )}
          >
            <Star size={13} fill={isPinned ? 'currentColor' : 'none'} />
          </button>
        )}

        {/* Tooltip when collapsed */}
        {isCollapsed && (
          <div className="pointer-events-none opacity-0 group-hover/item:opacity-100 transition-opacity absolute left-full ml-3 px-2.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-medium whitespace-nowrap shadow-lg border border-slate-700 z-50">
            {item.label}
          </div>
        )}
      </div>
    );
  };

  const sidebarContent = (isCollapsed: boolean) => (
    <div className="h-full bg-[#1E293B] dark:bg-slate-950 text-slate-100 flex flex-col border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className={cn('h-16 px-4 flex items-center justify-between border-b border-slate-800/80 shrink-0', isCollapsed && 'justify-center px-2')}>
        <button
          type="button"
          onClick={() => handleNavigate('/')}
          className="flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00] rounded-md p-1"
          title="Back to XobiyaERP Home"
        >
          <BrandLogo />
          {!isCollapsed && (
            <span className="font-bold tracking-tight text-base text-white">XobiyaERP</span>
          )}
        </button>

        {!isCollapsed && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="hidden lg:flex p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
        )}

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation drawer"
          className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* Expand button when collapsed */}
      {isCollapsed && (
        <div className="hidden lg:flex justify-center py-2 border-b border-slate-800/60">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Search Filter (expanded only) */}
      {!isCollapsed && (
        <div className="px-3 pt-3 pb-1">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter modules..."
              aria-label="Filter sidebar modules"
              className="w-full pl-8 pr-3 py-1.5 rounded-md bg-slate-900/70 border border-slate-700/80 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-[#FE4E00]"
            />
          </div>
        </div>
      )}

      {/* Navigation Groups */}
      <nav aria-label="Application modules" className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {/* Pinned */}
        {!isCollapsed && !filter && pinnedItems.length > 0 && (
          <div>
            <div className="px-2 pb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-400/90">
              <Star size={11} fill="currentColor" />
              <span>Pinned</span>
            </div>
            <div className="space-y-0.5">
              {pinnedItems.map((item) => renderNavItem(item, false))}
            </div>
          </div>
        )}

        {/* Recent */}
        {!isCollapsed && !filter && recentItems.length > 0 && (
          <div>
            <div className="px-2 pb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <Clock size={11} />
              <span>Recent</span>
            </div>
            <div className="space-y-0.5">
              {recentItems.map((item) => renderNavItem(item, false))}
            </div>
          </div>
        )}

        {/* Grouped Modules */}
        {APP_NAV_GROUPS.map((group) => {
          const groupItems = filteredItems.filter((i) => i.group === group.id);
          if (groupItems.length === 0) return null;
          const isOpen = filter ? true : openGroups[group.id];

          return (
            <div key={group.id}>
              {!isCollapsed && (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(group.id)}
                  className="w-full px-2 pb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    size={12}
                    className={cn('transition-transform duration-150', !isOpen && '-rotate-90')}
                  />
                </button>
              )}
              {(isOpen || isCollapsed) && (
                <div className="space-y-0.5">
                  {groupItems.map((item) => renderNavItem(item, isCollapsed))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="mt-auto p-3 border-t border-slate-800 space-y-2">
        {user && (
          <div className={cn('flex items-center gap-3 p-2 bg-slate-800/60 rounded-lg', isCollapsed && 'justify-center p-1.5')}>
            <div className="w-8 h-8 bg-[#FE4E00]/80 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate text-white">{user.displayName}</p>
                <p className="text-[10px] text-slate-400 truncate uppercase tracking-tight">
                  {user.role} Terminal
                </p>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          title={isCollapsed ? 'Exit System' : undefined}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-red-400 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer',
            isCollapsed && 'justify-center px-0'
          )}
        >
          <LogOut size={17} />
          {!isCollapsed && <span className="font-semibold">Exit System</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Rail */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="hidden lg:block shrink-0 z-20 relative h-screen"
      >
        {sidebarContent(collapsed)}
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-[260px] h-full"
            >
              {sidebarContent(false)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
