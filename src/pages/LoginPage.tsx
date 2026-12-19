import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { Target } from 'lucide-react';

export default function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isRegister) {
        await register(email, password, displayName);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setBusy(false);
    }
  };

  const handleBypassLogin = async () => {
    const demoEmail = 'admin@xobiya.com';
    const demoPassword = 'admin123';
    setIsRegister(false);
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setBusy(true);
    try {
      await login(demoEmail, demoPassword);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white p-6">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-neutral-900 flex items-center justify-center text-white">
            <Target size={32} />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 font-sans">XobiyaERP</h1>
        <p className="text-neutral-500 font-sans">Sign in to your workspace</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
          {isRegister && (
            <div>
              <label htmlFor="register-name" className="label-swiss">Full Name</label>
              <input aria-label="Full Name"
                id="register-name"
                type="text"
                required
                autoComplete="name"
                className="input-swiss"
                placeholder="John Doe"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
              />
            </div>
          )}
          <div>
            <label htmlFor="login-email" className="label-swiss">Email</label>
            <input aria-label="Email"
              id="login-email"
              type="email"
              required
              autoComplete="email"
              className="input-swiss"
              placeholder="you@company.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="login-password" className="label-swiss">Password</label>
            <input aria-label="Password"
              id="login-password"
              type="password"
              required
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              className="input-swiss"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" aria-live="polite" className="text-red-600 text-xs font-bold uppercase tracking-wider">{error}</p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {busy ? 'Processing...' : isRegister ? 'Create Account' : 'Sign in'}
          </button>

          {!isRegister && import.meta.env.DEV && (
            <button
              type="button"
              disabled={busy}
              onClick={handleBypassLogin}
              className="btn-secondary w-full flex items-center justify-center gap-2"
            >
              Development demo login only
            </button>
          )}
        </form>

        <button
          onClick={() => { setIsRegister(!isRegister); setError(''); }}
          className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
        >
          {isRegister ? 'Already have an account? Sign in' : 'New user? Create an account'}
        </button>

        <p className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest mt-12">
          Secure Terminal / v1.0.0
        </p>
      </div>
    </div>
  );
}
