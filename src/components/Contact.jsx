import { useState } from 'react'
import { SITE_CONFIG } from '../config/site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const onSubmit = e => {
    e.preventDefault()
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-t border-slate-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="badge-blue-pill mb-3 inline-flex">
            <span>✉️</span>
            <span>CONNECT & COLLABORATE</span>
          </span>
          <h2 className="section-heading">
            Get In <span className="text-[#0070F3]">Touch</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2.5 leading-relaxed">
            Available for executive roles in Aviation Security, Station Operations, and Defensive Cybersecurity / SOC.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">

          {/* Left Column info */}
          <div className="lg:col-span-5 space-y-4 min-w-0">
            <div className="portfolio-card-light space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl text-[#0070F3]">
                  📍
                </div>
                <div>
                  <div className="font-mono-code text-xs text-slate-500 font-semibold">Location</div>
                  <div className="font-outfit font-bold text-slate-900">Hyderabad, Telangana, India</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xl">📧</span>
                  <div className="min-w-0">
                    <div className="font-mono-code text-[11px] text-slate-500 font-semibold">Direct Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-outfit font-bold text-sm text-slate-900 hover:text-[#0070F3] transition-colors truncate block"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-[#0070F3] hover:text-[#0070F3] transition-colors flex-shrink-0"
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0070F3] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">💼</span>
                  <div>
                    <div className="font-mono-code text-[11px] text-slate-500 font-semibold">LinkedIn Profile</div>
                    <div className="font-outfit font-bold text-slate-900 group-hover:text-[#0070F3] transition-colors">Professional Network</div>
                  </div>
                </div>
                <span className="text-slate-400 group-hover:text-[#0070F3] text-sm">→</span>
              </a>

              <a
                href={SITE_CONFIG.tryhackmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0070F3] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">🔬</span>
                  <div>
                    <div className="font-mono-code text-[11px] text-slate-500 font-semibold">TryHackMe Profile</div>
                    <div className="font-outfit font-bold text-slate-900 group-hover:text-[#0070F3] transition-colors">Top 10% Global Rank</div>
                  </div>
                </div>
                <span className="text-slate-400 group-hover:text-[#0070F3] text-sm">→</span>
              </a>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7 min-w-0">
            <div className="portfolio-card-light">
              <h3 className="font-outfit font-bold text-lg sm:text-xl text-[#0F172A] mb-4">Send a Direct Message</h3>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="text-3xl text-emerald-600">✓</div>
                  <h4 className="font-outfit font-bold text-base text-[#0F172A]">Email Draft Opened</h4>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Your default email client was opened with your message pre-filled for <span className="font-mono-code font-semibold text-slate-800">{SITE_CONFIG.email}</span>. If it did not open, you can copy the email address on the left.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-secondary-white text-xs py-2 px-4"
                    >
                      {copied ? '✓ Email Copied' : 'Copy Email Address'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-blue text-xs py-2 px-4"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Your Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Your Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={onChange}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      required
                      placeholder="Opportunity / Security Inquiry"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows="4"
                      value={form.message}
                      onChange={onChange}
                      required
                      placeholder="Write your message here..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary-blue w-full justify-center py-3 text-sm">
                    <span>Send Message</span>
                    <span>→</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
