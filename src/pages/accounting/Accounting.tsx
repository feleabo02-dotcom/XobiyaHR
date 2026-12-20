import { type FC } from 'react';

const AccountingPage = () => {
  return (
    <div className="min-h-screen p-6 bg-[var(--bg-canvas)]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Accounting Module
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Multi-currency general ledger, journal entries, and bank reconciliation
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Account Cards */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <div className="flex items-start">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700">
                <svg className="h-6 w-6 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="12" y2="6"></line>
                  <line x1="3" y1="4" x2="21" y2="4"></line>
                  <line x1="3" y1="10" x2="7" y2="10"></line>
                  <line x1="12" y1="10" x2="15" y2="10"></line>
                  <line x1="9" y1="14" x2="15" y2="14"></line>
                  <rect x="3" y="18" width="18" height="4" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="20" r="1.5" />
                  <circle cx="15.5" cy="20" r="1.5" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Chart of Accounts</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Manage accounts, hierarchy, and codes</p>
              </div>
            </div>
            <ArrowRight className="ml-4 text-slate-400 dark:text-slate-500 text-sm align-middle transition-transform group-hover transform rotate-180" />
          </div>

          {/* Journal Entries Card */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <div className="flex items-start">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700">
                <svg className="h-6 w-6 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <line x1="4.23" y1="4.23" x2="19.77" y2="19.77"></line>
                  <line x1="19.77" y1="4.23" x2="4.23" y2="19.77"></line>
                  <line y1="12" x1="4" y2="20"></line>
                  <line y1="12" x1="20" y2="4"></line>
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Journal Entries</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Double-entry bookkeeping with debit/credit</p>
              </div>
            </div>
            <ArrowRight className="ml-4 text-slate-400 dark:text-slate-500 text-sm align-middle transition-transform group-hover rotate-180" />
          </div>

          {/* Tax & Reports Card */}
          <div className="group bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <div className="flex items-start">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700">
                <svg className="h-6 w-6 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V8l-8-2-8 2v8c0 6 8 10 8 10z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">Tax & Reports</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">VAT reports, financial statements, tax summaries</p>
              </div>
            </div>
            <ArrowRight className="ml-4 text-slate-400 dark:text-slate-500 text-sm align-middle transition-transform group-hover rotate-180" />
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArrowRightProps {
  className?: string;
}

const ArrowRight: FC<ArrowRightProps> = ({ className }) => (
  <svg className={`ml-4 -rotate-90 text-slate-400 dark:text-slate-500 text-sm ${className ?? ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polygon points="12 5 19 12 12 19"></polygon>
  </svg>
);

export default AccountingPage;