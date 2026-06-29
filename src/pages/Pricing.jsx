import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'For individual investors getting started',
    features: ['5 lease analyses/month', 'Basic market data', 'Email support', '1 portfolio'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/month',
    description: 'For property managers and small firms',
    features: ['Unlimited lease analyses', 'Full market intelligence', 'AI chat assistant', '5 portfolios', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large firms with custom needs',
    features: ['Everything in Pro', 'API access', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <div className="page-container">
      <AnimatedSection className="text-center">
        <h1 className="section-heading">Simple, transparent pricing</h1>
        <p className="section-subheading">
          Choose the plan that fits your portfolio. All plans include a 14-day free trial.
        </p>
      </AnimatedSection>

      <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <AnimatedSection key={plan.name} delay={i * 0.12}>
            <div className={`card-hover relative flex h-full flex-col ${plan.highlighted ? 'border-navy-800 ring-2 ring-navy-800' : ''}`}>
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-navy-800 px-4 py-1 text-xs font-semibold text-white shadow-soft">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-navy-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
              <div className="mt-5">
                <span className="text-4xl font-bold text-navy-900">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <Check className="h-4 w-4 shrink-0 text-accent-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to={plan.name === 'Enterprise' ? '/contact' : '/signup'}
                className={`mt-8 w-full text-center ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}
              >
                {plan.cta}
              </Link>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  );
}
