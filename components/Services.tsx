import {
  HeartHandshake,
  Brain,
  Users,
  Flower2,
  Target,
  CalendarCheck,
  Heart,
} from 'lucide-react'

const services = [
  {
    icon: HeartHandshake,
    title: 'Addiction Recovery',
    description:
      'Compassionate support to help individuals break free from substance dependency and build a lasting foundation for sobriety, health, and wholeness.',
    color: 'emerald',
    tag: 'Recovery',
  },
  {
    icon: Brain,
    title: 'Mental Health Support',
    description:
      'Professional counseling to address anxiety, depression, trauma, and emotional challenges — guiding you toward clarity, peace, and inner strength.',
    color: 'purple',
    tag: 'Wellness',
  },
  {
    icon: Flower2,
    title: 'Grief Counseling',
    description:
      'Gentle, compassionate guidance through loss — helping you honor grief while finding renewed hope and the courage to move forward.',
    color: 'rose',
    tag: 'Healing',
  },
  {
    icon: Target,
    title: 'Professional Life Coach',
    description:
      'One-on-one coaching to help you discover your purpose, set meaningful goals, overcome obstacles, and build the life you were created to live.',
    color: 'amber',
    tag: 'Growth',
  },
  {
    icon: Users,
    title: 'Community Programs',
    description:
      'Group sessions, outreach events, and community initiatives that build connection and belonging among those on their healing journey.',
    color: 'blue',
    tag: 'Community',
  },
  {
    icon: CalendarCheck,
    title: 'Event Planning & Coordination',
    description:
      'Professional event planning for community gatherings, fundraisers, retreats, and celebrations designed to unite and uplift.',
    color: 'teal',
    tag: 'Events',
  },
  {
    icon: Heart,
    title: 'Marriage Ministry',
    description:
      'Faith-centered marriage enrichment and counseling to strengthen bonds, improve communication, and build lasting, God-honoring relationships.',
    color: 'pink',
    tag: 'Family',
  },
]

const colors: Record<string, { bg: string; icon: string; link: string; tag: string }> = {
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', link: 'text-emerald-600 hover:text-emerald-700', tag: 'bg-emerald-100 text-emerald-700' },
  purple:  { bg: 'bg-purple-50',  icon: 'text-purple-600',  link: 'text-purple-600 hover:text-purple-700',   tag: 'bg-purple-100 text-purple-700' },
  rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600',    link: 'text-rose-600 hover:text-rose-700',       tag: 'bg-rose-100 text-rose-700' },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600',   link: 'text-amber-600 hover:text-amber-700',     tag: 'bg-amber-100 text-amber-700' },
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-600',    link: 'text-blue-600 hover:text-blue-700',       tag: 'bg-blue-100 text-blue-700' },
  teal:    { bg: 'bg-teal-50',    icon: 'text-teal-600',    link: 'text-teal-600 hover:text-teal-700',       tag: 'bg-teal-100 text-teal-700' },
  pink:    { bg: 'bg-pink-50',    icon: 'text-pink-600',    link: 'text-pink-600 hover:text-pink-700',       tag: 'bg-pink-100 text-pink-700' },
}

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
            Services Built Around{' '}
            <span className="text-emerald-600">You</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
            From personal transformation to community connection, Safe Place of Hope offers a full
            spectrum of restoration services — meeting you exactly where you are.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const c = colors[service.color]
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${c.icon}`} />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.tag}`}>
                    {service.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-1 mt-5 text-sm font-semibold ${c.link} transition-colors`}
                >
                  Learn more &rarr;
                </a>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 mb-4">Not sure which service is right for you?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg shadow-emerald-100"
          >
            Schedule a Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
