import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Upload, FileSearch, TrendingUp,
  MessageSquare, User, X, Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/analysis', label: 'Analysis', icon: FileSearch },
  { to: '/market', label: 'Market', icon: TrendingUp },
  { to: '/chat', label: 'Chat', icon: MessageSquare },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();

  return (
    <>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-navy-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white shadow-elevated transition-transform duration-300 ease-out lg:static lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ top: 'var(--nav-height, 0)' }}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 lg:hidden">
          <span className="text-sm font-semibold text-navy-800">Navigation</span>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100" aria-label="Close sidebar">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="hidden border-b border-gray-100 px-5 py-4 lg:block">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Workspace</p>
          <p className="mt-1 truncate text-sm font-semibold text-navy-900">{user?.name || 'User'}</p>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {links.map(({ to, label, icon: Icon }, i) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-navy-800 text-white shadow-soft'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-navy-800'
                }`
              }
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {({ isActive }) => (
                <>
                  <Icon className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isActive ? '' : 'group-hover:scale-110'}`} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-gray-100 p-4">
          <div className="rounded-xl bg-gradient-to-br from-navy-800 to-navy-900 p-4 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-green-400" />
              <p className="text-xs font-semibold">Pro Plan</p>
            </div>
            <p className="mt-1.5 text-xs text-gray-300">Unlimited lease analyses & AI chat</p>
          </div>
        </div>
      </aside>
    </>
  );
}
