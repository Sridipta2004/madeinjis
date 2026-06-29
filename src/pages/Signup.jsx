import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/PageTransition';

export default function Signup() {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', organization: '', accountType: 'Both' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in your name, email, and password.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    signup(form);
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <PageTransition className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-navy-900">Create your account</h1>
          <p className="mt-2 text-sm text-gray-500">Start your 14-day free trial — no credit card required</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="card mt-8 space-y-5 shadow-elevated"
        >
          {error && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-accent-red">
              {error}
            </motion.div>
          )}

          <div>
            <label htmlFor="name" className="label">Full Name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className="input-field" required />
          </div>
          <div>
            <label htmlFor="accountType" className="label">Account type</label>
            <select id="accountType" name="accountType" value={form.accountType} onChange={handleChange} className="input-field">
              <option value="Both">Company + Startup</option>
              <option value="Company">Company</option>
              <option value="Startup">Startup</option>
            </select>
          </div>
          <div>
            <label htmlFor="organization" className="label">Organization (optional)</label>
            <input id="organization" name="organization" type="text" value={form.organization} onChange={handleChange} className="input-field" placeholder="Company or startup name" />
          </div>
          <div>
            <label htmlFor="email" className="label">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="input-field" required />
          </div>
          <div>
            <label htmlFor="password" className="label">Password</label>
            <input id="password" name="password" type="password" value={form.password} onChange={handleChange} className="input-field" required />
          </div>
          <p className="text-xs text-gray-500">
            By signing up, you agree to our <Link to="/terms" className="text-navy-700 underline">Terms</Link> and <Link to="/privacy" className="text-navy-700 underline">Privacy Policy</Link>.
          </p>
          <button type="submit" className="btn-accent w-full" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </motion.form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account? <Link to="/login" className="font-semibold text-navy-800 hover:underline">Log in</Link>
        </p>
      </div>
    </PageTransition>
  );
}
