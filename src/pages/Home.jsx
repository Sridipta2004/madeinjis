import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BarChart3, FileSearch, Shield, Zap,
  Upload, Brain, LineChart, Star, CheckCircle2,
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const features = [
  { icon: FileSearch, title: 'Lease Analysis', description: 'Upload lease documents and get AI-extracted clauses, risks, and key terms in seconds.', color: 'bg-blue-50 text-navy-700' },
  { icon: BarChart3, title: 'Market Intelligence', description: 'Interactive charts and maps showing rent trends, vacancy rates, and yield forecasts.', color: 'bg-green-50 text-accent-green' },
  { icon: Shield, title: 'Risk Assessment', description: 'Identify vacancy risk, unfavorable clauses, and compliance issues before they cost you.', color: 'bg-red-50 text-accent-red' },
  { icon: Zap, title: 'AI Assistant', description: 'Real-time chat with your portfolio data for instant answers on ROI and market conditions.', color: 'bg-amber-50 text-amber-700' },
];

const steps = [
  { icon: Upload, step: '01', title: 'Upload Documents', description: 'Drag and drop lease agreements, amendments, and property files.' },
  { icon: Brain, step: '02', title: 'AI Extraction', description: 'Our engine extracts clauses, dates, obligations, and financial terms.' },
  { icon: LineChart, step: '03', title: 'Get Insights', description: 'View ROI, vacancy risk, rental yield, and market forecasts instantly.' },
];

const stats = [
  { value: 98, suffix: '%', label: 'Clause accuracy' },
  { value: 2.5, suffix: 'M+', label: 'Sq ft analyzed', prefix: '' },
  { value: 40, suffix: '%', label: 'Faster due diligence' },
  { value: 500, suffix: '+', label: 'CRE professionals' },
];

const testimonials = [
  { quote: 'CreAI cut our lease review time from days to minutes. The risk scoring alone has saved us from two bad deals.', author: 'Sarah Chen', role: 'VP of Acquisitions, Meridian Capital' },
  { quote: 'The market intelligence dashboard gives our team a competitive edge in every negotiation.', author: 'James Okonkwo', role: 'Portfolio Manager, Apex Properties' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="hero-gradient hero-mesh relative text-navy-900">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-10 bottom-10 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-200/25 blur-3xl"
          />
        </div>

        <div className="page-container relative py-24 text-center lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-violet-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500" />
              AI-Powered CRE Intelligence Platform
            </span>
            <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Commercial Real Estate,
              <br />
              <span className="bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
                Powered by AI
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
              CreAI transforms lease documents into actionable intelligence — ROI projections,
              vacancy risk scores, and market forecasts in one professional platform.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/signup" className="btn-gradient !px-8 !py-3.5 !text-base">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary !px-8 !py-3.5">
                View Pricing
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="rounded-2xl border border-violet-200/50 bg-white/70 p-1 shadow-elevated backdrop-blur-md">
              <div className="rounded-xl bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6">
                <div className="grid grid-cols-3 gap-4 text-left">
                  {[
                    { label: 'Portfolio ROI', value: '12.4%', change: '+2.1%', color: 'text-emerald-600' },
                    { label: 'Vacancy Risk', value: 'Low', change: 'Stable', color: 'text-violet-600' },
                    { label: 'Rental Yield', value: '6.4%', change: '+0.3%', color: 'text-cyan-600' },
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ y: -4 }}
                      className="rounded-xl border border-white bg-white/80 p-4 shadow-soft"
                    >
                      <p className="text-xs font-medium text-gray-500">{item.label}</p>
                      <p className={`mt-1 text-2xl font-bold ${item.color}`}>{item.value}</p>
                      <p className="mt-1 text-xs text-gray-500">{item.change}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-12">
        <div className="page-container">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <p className="text-3xl font-bold text-navy-900">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix || ''} />
                </p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container py-20">
        <AnimatedSection className="text-center">
          <h2 className="section-heading">Everything you need to invest smarter</h2>
          <p className="section-subheading">
            From document upload to market analysis, CreAI covers the full CRE intelligence workflow.
          </p>
        </AnimatedSection>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description, color }, i) => (
            <AnimatedSection key={title} delay={i * 0.1}>
              <div className="card-hover group h-full text-center">
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${color} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="bg-navy-50 py-20">
        <div className="page-container">
          <AnimatedSection className="text-center">
            <h2 className="section-heading">How it works</h2>
            <p className="section-subheading">Three simple steps to smarter CRE decisions</p>
          </AnimatedSection>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, step, title, description }, i) => (
              <AnimatedSection key={step} delay={i * 0.15}>
                <div className="relative card-hover h-full">
                  <span className="text-5xl font-bold text-navy-100">{step}</span>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container py-20">
        <AnimatedSection className="text-center">
          <h2 className="section-heading">Trusted by CRE professionals</h2>
        </AnimatedSection>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.author} delay={i * 0.15}>
              <div className="card-hover h-full">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed text-gray-600">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="text-sm font-semibold text-navy-900">{t.author}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="hero-gradient relative py-20 text-navy-900">
        <div className="page-container relative text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to transform your portfolio?</h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-600">
              Join property managers and investors using CreAI to make data-driven decisions.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/signup" className="btn-gradient !px-8 !py-3">
                Get Started Today
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1.5 text-gray-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> 14-day free trial</span>
                <span className="flex items-center gap-1.5 text-gray-600"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> No credit card</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
