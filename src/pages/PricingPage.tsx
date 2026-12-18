import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Check } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import {
  PricingSection,
  FaqSection,
  FinalCtaSection,
  FooterSection,
  DemoRequestModal,
} from '../components/landing/LandingSections';

const COMPARISON = [
  { feature: 'Workers, Positions & Org Directory', starter: true, growth: true, enterprise: true },
  { feature: 'Absences & Leave Approval Workflows', starter: true, growth: true, enterprise: true },
  { feature: 'Requisitions & Staffing Assignments', starter: true, growth: true, enterprise: true },
  { feature: 'Procurement, Vendors & Purchase Orders', starter: false, growth: true, enterprise: true },
  { feature: 'Sales, Customers & Order Tracking', starter: false, growth: true, enterprise: true },
  { feature: 'REST API & Priority SLA Support', starter: false, growth: true, enterprise: true },
  { feature: 'Multi-Entity & Dedicated MySQL Cluster', starter: false, growth: false, enterprise: true },
  { feature: 'SAML SSO & SCIM Provisioning', starter: false, growth: false, enterprise: true },
];

export default function PricingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Pricing | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Simple, transparent per-seat pricing for XobiyaERP. Start with core HR or deploy the full ERP suite.');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Link to="/" className="hover:text-[#FE4E00]">Home</Link>
              <span>/</span>
              <span className="font-semibold text-slate-900 dark:text-white">Pricing</span>
            </nav>
          </div>

          <PricingSection onOpenDemo={() => setDemoOpen(true)} />

          {/* Feature Comparison Table */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-slate-900 dark:text-white mb-8">
              Compare plans
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-4 px-5 font-bold">Capability</th>
                    <th className="py-4 px-4 text-center font-bold">Starter</th>
                    <th className="py-4 px-4 text-center font-bold text-[#FE4E00]">Growth</th>
                    <th className="py-4 px-4 text-center font-bold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 px-5 font-medium text-slate-800 dark:text-slate-200">{row.feature}</td>
                      {[row.starter, row.growth, row.enterprise].map((ok, i) => (
                        <td key={i} className="py-3.5 px-4 text-center">
                          {ok ? (
                            <span className="inline-flex w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 items-center justify-center">
                              <Check size={12} strokeWidth={3} />
                            </span>
                          ) : (
                            <span className="text-slate-300 dark:text-slate-700">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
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
