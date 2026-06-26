import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiCheck, FiAlertCircle, FiMail } from 'react-icons/fi';
import { ScrollReveal } from '../hooks/useAnimations';
import { CodeBracket } from './OrnamentDivider';
import { sendContact } from '../services/api';
import { profile } from '../data/fallback';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    
    try {
      await sendContact(form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.response?.data?.message || 'Failed to send message. Please try again.');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-dev">
      <CodeBracket position="top-left" />
      <CodeBracket position="bottom-right" />

      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="mb-16">
          <p className="section-label mb-3">contact</p>
          <h2 className="section-title accent-underline">Let's Connect</h2>
          <p className="mt-4 text-slate-text">
            Have a project in mind? Drop me a message and I'll get back to you.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="terminal-window">
            <div className="terminal-header">
              <span className="terminal-dot bg-red-500" />
              <span className="terminal-dot bg-yellow-500" />
              <span className="terminal-dot bg-neon-green" />
              <span className="ml-2 text-slate-muted text-xs">send-message.form</span>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-mono text-xs text-accent mb-2">
                    name<span className="text-slate-muted">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dev border border-dev-border rounded-lg font-mono text-sm text-slate-light
                               focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-slate-muted"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs text-accent mb-2">
                    email<span className="text-slate-muted">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dev border border-dev-border rounded-lg font-mono text-sm text-slate-light
                               focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-slate-muted"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block font-mono text-xs text-accent mb-2">
                  subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dev border border-dev-border rounded-lg font-mono text-sm text-slate-light
                             focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-slate-muted"
                  placeholder="Project collaboration"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs text-accent mb-2">
                  message<span className="text-slate-muted">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-dev border border-dev-border rounded-lg font-mono text-sm text-slate-light resize-none
                             focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-slate-muted"
                  placeholder="Tell me about your project..."
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 font-mono text-sm text-slate-text hover:text-accent transition-colors"
                >
                  <FiMail size={14} />
                  {profile.email}
                </a>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'loading' ? (
                    'Sending...'
                  ) : (
                    <>
                      submit() <FiSend />
                    </>
                  )}
                </motion.button>
              </div>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-neon-green font-mono text-sm"
                  >
                    <FiCheck /> Message sent successfully!
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-red-400 font-mono text-sm"
                  >
                    <FiAlertCircle /> {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
