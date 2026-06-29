import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Building2, Bell, Lock, Save } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    organization: user?.organization || '',
    role: user?.role || 'Portfolio Manager',
    notifications: true,
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 600));
    updateProfile(form);
    setSaving(false);
    showToast('Profile updated successfully!');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader title="Profile" subtitle="Manage your account settings and preferences" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card shadow-elevated">
        <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-2xl font-bold text-white">
            {form.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-navy-900">{form.name}</h2>
            <p className="text-sm text-gray-500">{form.role}{form.organization ? ` at ${form.organization}` : ''}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div>
            <label htmlFor="name" className="label"><User className="mr-1 inline h-4 w-4" />Full Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label htmlFor="email" className="label"><Mail className="mr-1 inline h-4 w-4" />Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label htmlFor="organization" className="label"><Building2 className="mr-1 inline h-4 w-4" />Organization</label>
            <input id="organization" name="organization" value={form.organization} onChange={handleChange} className="input-field" />
          </div>
          <div>
            <label htmlFor="role" className="label">Role</label>
            <input id="role" name="role" value={form.role} onChange={handleChange} className="input-field" />
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-gray-300">
            <Bell className="h-5 w-5 text-navy-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-navy-800">Email Notifications</p>
              <p className="text-xs text-gray-500">Alerts for lease expirations and risk changes</p>
            </div>
            <input type="checkbox" name="notifications" checked={form.notifications} onChange={handleChange} className="h-4 w-4 rounded border-gray-300" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary" disabled={saving}>
              <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" className="btn-secondary"><Lock className="h-4 w-4" /> Change Password</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
