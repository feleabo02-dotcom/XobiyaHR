import { useEffect, useState, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { ThemeProvider, useTheme } from './lib/ThemeContext';
import { Menu, Search, Sun, Moon, Command } from 'lucide-react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { APP_NAV_ITEMS } from './data/erpCatalog';
import AppSidebar from './components/app/AppSidebar';
import CommandPalette from './components/app/CommandPalette';
import { ToastProvider } from './components/ui/use-toast';

import LandingPage from './pages/LandingPage';
import ProductsOverviewPage from './pages/ProductsOverviewPage';
import ModuleLandingPage from './pages/ModuleLandingPage';
import SolutionsPage from './pages/SolutionsPage';
import IndustriesPage from './pages/IndustriesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ResourcesPage from './pages/ResourcesPage';
import Dashboard from './pages/Dashboard';
import Ecosystem from './pages/Ecosystem';
import Workers from './pages/Workers';
import Positions from './pages/Positions';
import Absences from './pages/Absences';
import Assignments from './pages/Assignments';
import Requisitions from './pages/Requisitions';
import Procurement from './pages/Procurement';
import Sales from './pages/Sales';
import Crm from './pages/crm/Crm';
import AccountingPage from './pages/accounting/Accounting';
import LoginPage from './pages/LoginPage';

const PINNED_STORAGE_KEY = 'xobiya_pinned_modules';
const RECENT_STORAGE_KEY = 'xobiya_recent_modules';

function AppShell({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const { resolvedTheme, toggleTheme } = useTheme();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PINNED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : ['dashboard', 'workers'];
    } catch {
      return ['dashboard', 'workers'];
    }
  });

  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const activeItem = APP_NAV_ITEMS.find((i) => location.pathname === i.path) || APP_NAV_ITEMS[0];

  // Track recently accessed modules
  useEffect(() => {
    if (!activeItem) return;
    setRecentIds((prev) => {
      const next = [activeItem.id, ...prev.filter((id) => id !== activeItem.id)].slice(0, 5);
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, [activeItem?.id]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleTogglePin = (id: string) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-400 font-mono text-xs">
        LOADING XOBIYA_ERP_MODULE...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="h-screen flex bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 overflow-hidden font-sans">
      <AppSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileDrawerOpen}
        onCloseMobile={() => setMobileDrawerOpen(false)}
        pinnedIds={pinnedIds}
        onTogglePin={handleTogglePin}
        recentIds={recentIds}
      />

      <main className="flex-1 flex flex-col relative overflow-hidden min-w-0">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 z-10 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <Menu size={20} />
            </button>

            <div className="flex items-baseline gap-3 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white truncate">
                {activeItem.label}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open global search and command palette"
              className="flex items-center gap-2.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-xs text-slate-500 dark:text-slate-400 transition-colors cursor-pointer sm:w-56 lg:w-64 justify-between"
            >
              <span className="flex items-center gap-2 truncate">
                <Search size={14} className="shrink-0" />
                <span className="hidden sm:inline truncate">Jump to module or action...</span>
              </span>
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500">
                <Command size={10} />K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
              className="p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate-400 border-l pl-4 border-slate-200 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="uppercase">Operational</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-5 sm:p-8 lg:p-10 space-y-8 bg-[#F8FAFC] dark:bg-[#0B1120]">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="max-w-7xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>

          <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200 dark:border-slate-800 pt-8 mt-12 pb-4">
            <div className="flex gap-4 items-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">XobiyaERP v1.0</span>
              <span className="w-1 h-1 bg-slate-200 dark:bg-slate-700 rounded-full" />
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Environment: Production</span>
            </div>
            <div className="text-[9px] text-slate-400 font-mono">
              Last Sync: {new Date().toISOString().split('T')[0]} | MySQL Cluster
            </div>
          </footer>
        </div>
      </main>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        recentIds={recentIds}
      />
    </div>
  );
}

function LoginRoute() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-400 font-mono text-xs">
        LOADING XOBIYA_ERP_MODULE...
      </div>
    );
  }
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  return <LoginPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/products" element={<ProductsOverviewPage />} />
                <Route path="/products/:slug" element={<ModuleLandingPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/login" element={<LoginRoute />} />
                <Route path="/dashboard" element={<AppShell><Dashboard /></AppShell>} />
                <Route path="/crm" element={<AppShell><Crm /></AppShell>} />
                <Route path="/accounting" element={<AppShell><AccountingPage /></AppShell>} />
                <Route path="/ecosystem" element={<AppShell><Ecosystem /></AppShell>} />
                <Route path="/workers" element={<AppShell><Workers /></AppShell>} />
                <Route path="/positions" element={<AppShell><Positions /></AppShell>} />
                <Route path="/absences" element={<AppShell><Absences /></AppShell>} />
                <Route path="/assignments" element={<AppShell><Assignments /></AppShell>} />
                <Route path="/requisitions" element={<AppShell><Requisitions /></AppShell>} />
                <Route path="/procurement" element={<AppShell><Procurement /></AppShell>} />
                <Route path="/sales" element={<AppShell><Sales /></AppShell>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </ToastProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
