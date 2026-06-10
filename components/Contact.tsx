'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'

const serviceOptions = [
  'Addiction Recovery',
  'Mental Health Support',
  'Grief Counseling',
  'Professional Life Coach',
  'Community Programs',
  'Event Planning & Coordination',
  'Marriage Ministry',
  'Not sure — help me choose',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-slate-800">
            Take the First <span className="text-emerald-600">Step</span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Reaching out is the bravest thing you can do. We&apos;re here, we&apos;re listening, and
            we&apos;re ready to walk this journey with you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left info panel */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Reach Out Directly</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We understand that taking the first step can feel overwhelming. Know that you&apos;re safe
                here — all inquiries are completely confidential.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: 'Phone',
                  value: 'Call or Text Anytime',
                  detail: 'Number coming soon',
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'Send Us a Message',
                  detail: 'info@safeplaceofhope.org',
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: 'Serving Our Community',
                  detail: 'Location info coming soon',
                },
              ].map(({ icon: Icon, label, value, detail }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{value}</div>
                    <div className="text-sm text-slate-500">{detail}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="pt-4 border-t border-slate-200">
              <p className="text-sm font-semibold text-slate-700 mb-3">Follow Our Journey</p>
              <div className="flex gap-3">
                {[
                  { name: 'Facebook', letter: 'f', bg: 'bg-blue-600 hover:bg-blue-700' },
                  { name: 'Instagram', letter: 'in', bg: 'bg-gradient-to-br from-purple-600 to-pink-600 hover:opacity-90' },
                  { name: 'Twitter / X', letter: 'X', bg: 'bg-slate-800 hover:bg-slate-700' },
                  { name: 'YouTube', letter: '▶', bg: 'bg-red-600 hover:bg-red-700' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className={`w-9 h-9 ${social.bg} rounded-lg flex items-center justify-center text-white text-xs font-bold transition-opacity`}
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.letter}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Message Received!</h3>
                <p className="text-slate-500 max-w-sm mx-auto">
                  Thank you for reaching out. A member of our team will be in touch with you very
                  soon. Remember — you are not alone.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-emerald-600 text-sm font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">
                    Service of Interest <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    required
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Select a service...</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Share a little about what you're going through or what you need. This is a safe space."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm resize-none"
                  />
                </div>

                <p className="text-xs text-slate-400">
                  All information shared is strictly confidential. By submitting this form, you
                  agree to be contacted by our team.
                </p>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
