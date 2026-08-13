import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="badge-blue-pill mb-4 inline-flex">
            <span>✉️</span>
            <span>CONNECT & COLLABORATE</span>
          </span>
          <h2 className="font-outfit text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
            Get In <span className="text-[#0070F3]">Touch</span>.
          </h2>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Available for executive roles in Aviation Security, Station Operations, and Defensive Cybersecurity / SOC.
          </p>
        </div>

        {/* Grid */}
        <div className="max-w-4xl mx-auto grid lg:grid-cols-12 gap-8">

          {/* Left Column info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="portfolio-card-light space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl text-[#0070F3]">
                  📍
                </div>
                <div>
                  <div className="font-mono-code text-xs text-slate-500 font-semibold">Location</div>
                  <div className="font-outfit font-bold text-slate-900">Hyderabad, Telangana, India</div>
                </div>
              </div>

              <a
                href="https://linkedin.com"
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
                href="https://tryhackme.com"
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
          <div className="lg:col-span-7">
            <div className="portfolio-card-light">
              <h3 className="font-outfit font-bold text-xl text-slate-900 mb-6">Send a Direct Message</h3>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="text-3xl mb-2 text-emerald-600">✓</div>
                  <h4 className="font-outfit font-bold text-xl text-slate-900 mb-1">Message Sent Successfully</h4>
                  <p className="text-xs text-slate-600">Thank you for reaching out. I will respond to your inquiry shortly.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Your Name</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        required
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Your Email</label>
                      <input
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
                    <label className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Subject</label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      required
                      placeholder="Opportunity / Security Inquiry"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0070F3] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-code text-xs text-slate-600 mb-1 font-semibold uppercase">Message</label>
                    <textarea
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
