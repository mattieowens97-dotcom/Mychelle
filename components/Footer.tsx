import { Heart } from 'lucide-react'

const serviceLinks = [
  'Addiction Recovery',
  'Mental Health Support',
  'Grief Counseling',
  'Life Coaching',
  'Community Programs',
  'Event Planning',
  'Marriage Ministry',
]

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#contact', label: 'Contact' },
  { href: '#contact', label: 'Free Consultation' },
]

const crisisResources = [
  {
    name: '988 Suicide & Crisis Lifeline',
    detail: 'Call or text 988',
  },
  {
    name: 'SAMHSA National Helpline',
    detail: '1-800-662-4357 (free, 24/7)',
  },
  {
    name: 'Crisis Text Line',
    detail: 'Text HOME to 741741',
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <div>
                <span className="font-bold text-white text-sm leading-none block">
                  Safe Place of Hope
                </span>
                <span className="text-xs text-emerald-400">Life Restoration Services</span>
              </div>
            </a>
            <p className="text-sm leading-relaxed">
              Compassionate, professional life restoration services for individuals and families
              ready to heal, grow, and thrive.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { letter: 'f', label: 'Facebook' },
                { letter: 'in', label: 'Instagram' },
                { letter: 'X', label: 'Twitter' },
                { letter: '▶', label: 'YouTube' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-8 h-8 bg-slate-800 hover:bg-emerald-600 rounded-lg flex items-center justify-center text-xs font-bold transition-colors"
                >
                  {s.letter}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Our Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm hover:text-emerald-400 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Crisis resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Crisis Resources</h4>
            <div className="space-y-4">
              {crisisResources.map((r) => (
                <div key={r.name}>
                  <div className="text-white text-sm font-medium">{r.name}</div>
                  <div className="text-slate-400 text-sm mt-0.5">{r.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Safe Place of Hope. All rights reserved.
          </p>
          <p className="text-sm flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> for our
            community
          </p>
        </div>
      </div>
    </footer>
  )
}
