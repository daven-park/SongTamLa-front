import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const SignupPage = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    orgName: '',
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage('Signup API not ready — wiring placeholder stored payload in memory.');
    setTimeout(() => setBusy(false), 600);
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white px-8 py-10 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Sign up</p>
        <h1 className="text-2xl font-semibold text-slate-900">Create a songtamla account</h1>
        <p className="mt-2 text-sm text-slate-500">
          This is a functional skeleton so UI states can be wired before auth endpoints exist.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Organization / workspace</label>
          <input
            type="text"
            value={form.orgName}
            onChange={(event) => handleChange('orgName', event.target.value)}
            placeholder="Team Jeju"
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(event) => handleChange('email', event.target.value)}
            placeholder="admin@songtamla.com"
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(event) => handleChange('password', event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-accentAlt disabled:opacity-50"
        >
          {busy ? 'Creating workspace…' : 'Create account'}
        </button>

        {message && <p className="text-xs text-slate-500">{message}</p>}
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        Already have access?{' '}
        <Link to="/login" className="text-accent hover:text-accentAlt">
          Go to login
        </Link>
      </p>
    </div>
  );
};

export default SignupPage;
