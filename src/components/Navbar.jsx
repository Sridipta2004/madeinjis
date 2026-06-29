import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Building2, LogOut, LayoutDashboard, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/contact', label: 'Contact' },
];

const appRoutes = ['/dashboard', '/upload', '/analysis', '/market', '/chat', '/profile'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const isAppPage = appRoutes.some((r) => location.pathname.startsWith(r));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setUserMenu(false);
  }, [location.pathname]);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || isAppPage
          ? 'border-b border-gray-200/80 bg-white/95 shadow-soft backdrop-blur-md'
          : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-800 shadow-soft"
          >
            <Building2 className="h-5 w-5 text-white" />
          </motion.div>
          <span className="text-xl font-bold text-navy-900">
            Cre<span className="text-accent-green">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${isActive(to) ? 'nav-link-active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserMenu(!userMenu)}
                className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-navy-800 shadow-soft transition hover:shadow-elevated"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy-100 text-xs font-bold text-navy-700">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className="max-w-[120px] truncate">{user?.name?.split(' ')[0]}</span>
              </button>
              <AnimatePresence>
                {userMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-elevated"
                  >
                    <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                      <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">
                      <User className="h-4 w-4" /> Profile
                    </Link>
                    <hr className="my-1 border-gray-100" />
                    <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-accent-red hover:bg-red-50">
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary !py-2 !px-4">Log in</Link>
              <Link to="/signup" className="btn-primary !py-2 !px-4">Get Started</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-200 bg-white md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map(({ to, label }) => (
                <Link key={to} to={to} className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy-700 hover:bg-gray-50">
                  {label}
                </Link>
              ))}
              <hr className="my-2 border-gray-200" />
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy-700 hover:bg-gray-50">Dashboard</Link>
                  <button type="button" onClick={handleLogout} className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-accent-red hover:bg-red-50">Sign out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary w-full">Log in</Link>
                  <Link to="/signup" className="btn-primary w-full">Get Started</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
