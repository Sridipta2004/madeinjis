import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);
    showToast('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="page-container">
      <div className="mx-auto max-w-5xl">
        <AnimatedSection className="text-center">
          <h1 className="section-heading">Contact Us</h1>
          <p className="section-subheading">Have questions? We&apos;d love to hear from you.</p>
        </AnimatedSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            {[
              { icon: Mail, title: 'Email', content: 'support@creai.com' },
              { icon: Phone, title: 'Phone', content: '+1 (555) 123-4567' },
              { icon: MapPin, title: 'Office', content: '100 Market Street, Suite 400\nSan Francisco, CA 94105' },
            ].map(({ icon: Icon, title, content }, i) => (
              <AnimatedSection key={title} delay={i * 0.1}>
                <div className="card-hover flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50">
                    <Icon className="h-5 w-5 text-navy-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-800">{title}</p>
                    <p className="mt-1 whitespace-pre-line text-sm text-gray-500">{content}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2} className="lg:col-span-3">
            <motion.form onSubmit={handleSubmit} className="card shadow-elevated space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">Name</label>
                  <input id="name" name="name" value={form.name} onChange={handleChange} className="input-field" required />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="input-field" required />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="label">Subject</label>
                <input id="subject" name="subject" value={form.subject} onChange={handleChange} className="input-field" required />
              </div>
              <div>
                <label htmlFor="message" className="label">Message</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} className="input-field resize-none" required />
              </div>
              <button type="submit" className="btn-primary" disabled={sending}>
                <Send className="h-4 w-4" /> {sending ? 'Sending...' : 'Send Message'}
              </button>
            </motion.form>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
