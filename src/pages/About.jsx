import { Target, Users, Award } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const values = [
  { icon: Target, title: 'Our Mission', description: 'Democratize commercial real estate intelligence by making AI-powered analysis accessible to every investor and property manager.' },
  { icon: Users, title: 'Our Team', description: 'A diverse team of CRE professionals, data scientists, and engineers building the future of property intelligence.' },
  { icon: Award, title: 'Our Vision', description: 'A world where every real estate decision is backed by data, reducing risk and maximizing returns for all stakeholders.' },
];

const team = [
  { name: 'Dr. Elena Vasquez', role: 'CEO & Co-founder', bio: '15 years in CRE acquisitions' },
  { name: 'Marcus Chen', role: 'CTO', bio: 'Former ML lead at major proptech firm' },
  { name: 'Priya Sharma', role: 'Head of Product', bio: 'Ex-JLL, commercial leasing expert' },
];

export default function About() {
  return (
    <div className="page-container">
      <AnimatedSection className="mx-auto max-w-3xl text-center">
        <h1 className="section-heading">About CreAI</h1>
        <p className="section-subheading">
          We&apos;re on a mission to transform how commercial real estate professionals
          analyze leases, assess risk, and make investment decisions.
        </p>
      </AnimatedSection>

      <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
        {values.map(({ icon: Icon, title, description }, i) => (
          <AnimatedSection key={title} delay={i * 0.1}>
            <div className="card-hover h-full text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50">
                <Icon className="h-7 w-7 text-navy-700" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{description}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="mx-auto mt-16 max-w-3xl">
        <div className="card">
          <h2 className="text-xl font-semibold text-navy-900">Our Story</h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            CreAI was founded by commercial real estate veterans who spent years manually reviewing
            lease documents and compiling market reports. We knew there had to be a better way.
            By combining natural language processing with comprehensive market data, CreAI automates
            the tedious work so professionals can focus on strategy and relationships.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-navy-900">Leadership Team</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <div className="card-hover text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-xl font-bold text-white">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-4 font-semibold text-navy-900">{member.name}</h3>
                <p className="text-sm text-accent-green">{member.role}</p>
                <p className="mt-2 text-xs text-gray-500">{member.bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
