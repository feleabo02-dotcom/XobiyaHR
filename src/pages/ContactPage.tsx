import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Mail, MessageSquare, Clock, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/landing/Navbar';
import { FooterSection, DemoRequestModal } from '../components/landing/LandingSections';

export default function ContactPage() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Contact & Demo | XobiyaERP';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', 'Get in touch with the XobiyaERP team for demos, onboarding, or technical questions.');
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 dark:text-slate-400 mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-[#FE4E00]">Home</Link>
            <span>/</span>
            <span className="font-semibold text-slate-900 dark:text-white">Contact</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.08]">
                Talk to our{' '}
                <span className="font-semibold text-[#FE4E00] dark:text-[#FF7438]">team.</span>
              </h1>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Have questions about module rollout, pricing, or deployment? Send us a message and we will respond promptly.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  { icon: Mail, title: 'Sales & Demos', detail: 'Walk through HR, Procurement, and Sales live.' },
                  { icon: MessageSquare, title: 'Technical Support', detail: 'Questions about setup, MySQL, and API access.' },
                  { icon: Clock, title: 'Response Window', detail: 'Typically within one business day.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#FE4E00] flex items-center justify-center shrink-0">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#F4F5F7] dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-7 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={28} />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      Message received
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                      Thank you, <span className="font-semibold">{name}</span>. We will follow up with{' '}
                      <span className="font-semibold">{company || 'your team'}</span> at{' '}
                      <span className="font-semibold">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setCompany('');
                        setMessage('');
                      }}
                      className="btn-secondary rounded-full px-6"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="label-swiss">Full Name</label>
                        <input aria-label="Full Name"
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="input-swiss bg-white dark:bg-slate-950"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="label-swiss">Work Email</label>
                        <input aria-label="Work Email"
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="input-swiss bg-white dark:bg-slate-950"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="label-swiss">Company</label>
                      <input aria-label="Company"
                        id="contact-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Meridian Logistics"
                        className="input-swiss bg-white dark:bg-slate-950"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="label-swiss">How can we help?</label>
                      <textarea aria-label="How can we help?"
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us which modules you are interested in..."
                        className="input-swiss bg-white dark:bg-slate-950 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#FE4E00] hover:bg-[#E04400] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </main>

        <FooterSection />
        <DemoRequestModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </MotionConfig>
  );
}
