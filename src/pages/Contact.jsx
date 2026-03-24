import { useState } from 'react'
import { motion } from 'framer-motion'
import { submitContact } from '../services/api'
import Footer from '../components/Footer'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay }
})

const contactInfo = [
  { icon: '📧', label: 'Email', value: 'hello@dataskills.io', sub: 'We reply within 24 hours' },
  { icon: '📍', label: 'Location', value: 'Nairobi, Kenya', sub: 'East Africa Hub' },
  { icon: '💬', label: 'Community', value: 'Discord Server', sub: '2,400+ members' },
  { icon: '📞', label: 'Phone', value: '+254 700 000 000', sub: 'Mon–Fri, 9am–5pm EAT' },
]

const faqs = [
  { q: 'Are the free courses really free?', a: 'Yes! No credit card required. Free courses are permanently free.' },
  { q: 'What does PRO include?', a: 'PRO unlocks all premium courses, certificates, priority support, and new content as it launches.' },
  { q: 'Can I get a refund?', a: 'We offer a 14-day money-back guarantee on all PRO plans, no questions asked.' },
  { q: 'Do certificates work for job applications?', a: 'Yes. Our certificates include a verification URL and are recognized by employers across Africa and globally.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      await submitContact({ ...form, date: new Date().toISOString() })
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setError('Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">

      {/* Hero */}
      <section className="relative py-24 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-brand-500 text-sm font-semibold tracking-widest uppercase">Contact Us</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-4">Get in Touch</h1>
            <p className="text-gray-400 text-lg">Have a question, feedback, or partnership inquiry? We'd love to hear from you.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {contactInfo.map((c, i) => (
              <motion.div key={c.label} {...fadeUp(i * 0.08)}
                className="p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 text-center">
                <div className="text-3xl mb-3">{c.icon}</div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">{c.value}</div>
                <div className="text-xs text-gray-500 mt-1">{c.sub}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Form */}
            <motion.div {...fadeUp()}>
              <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a Message</h2>

              {sent ? (
                <div className="bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 rounded-2xl p-8 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white text-lg mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-outline mt-4 !py-2 !text-sm">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Your Name</label>
                      <input type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                        placeholder="" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
                      <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                        placeholder="you@example.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject</label>
                    <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500">
                      <option value="">Select a topic...</option>
                      <option>General Inquiry</option>
                      <option>Course Content</option>
                      <option>Technical Support</option>
                      <option>PRO Membership</option>
                      <option>Partnership</option>
                      <option>Report a Bug</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message</label>
                    <textarea rows={5} required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500 resize-none"
                      placeholder="Tell us how we can help..." />
                  </div>

                  <button type="submit" disabled={sending} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                    {sending ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</> : 'Send Message →'}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map + FAQ */}
            <div className="space-y-8">
              {/* Map placeholder */}
              <motion.div {...fadeUp(0.15)}>
                <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">Find Us</h2>
                <div className="w-full h-56 bg-gray-100 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-accent-500/5" />
                  <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <div className="text-5xl mb-3">📍</div>
                    <p className="font-display font-semibold text-gray-700 dark:text-gray-300">Nairobi, Kenya</p>
                    <p className="text-sm text-gray-500 mt-1">Westlands Business District</p>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                      className="mt-3 text-xs text-brand-500 hover:underline flex items-center gap-1">
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* FAQ */}
              <motion.div {...fadeUp(0.2)}>
                <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <details key={i} className="group bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 cursor-pointer">
                      <summary className="font-medium text-gray-900 dark:text-white text-sm list-none flex items-center justify-between">
                        {faq.q}
                        <svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
