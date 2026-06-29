import { Link } from 'react-router-dom';
import { Building2, Mail } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const footerLinks = {
  Product: [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/upload', label: 'Upload' },
    { to: '/analysis', label: 'Analysis' },
  ],
  Company: [
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ],
  Legal: [
    { to: '/terms', label: 'Terms of Service' },
    { to: '/privacy', label: 'Privacy Policy' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <AnimatedSection className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Cre<span className="text-green-400">AI</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              AI-powered commercial real estate intelligence for smarter investment decisions.
            </p>
            <a href="mailto:support@creai.com" className="mt-4 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
              <Mail className="h-4 w-4" /> support@creai.com
            </a>
          </AnimatedSection>

          {Object.entries(footerLinks).map(([section, links], i) => (
            <AnimatedSection key={section} delay={i * 0.1}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">{section}</h3>
              <ul className="mt-4 space-y-2.5">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-sm text-gray-400 transition duration-200 hover:translate-x-0.5 hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} CreAI. All rights reserved.</p>
          <p className="text-xs text-gray-600">Built for commercial real estate professionals</p>
        </div>
      </div>
    </footer>
  );
}
