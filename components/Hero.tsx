import { ArrowRight, Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-slate-800 to-purple-900" />

      {/* Decorative light orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-emerald-300 text-sm font-medium px-4 py-1.5 rounded-full mb-8 border border-white/20">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Services Available Now — Free Consultation
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          A{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-400">
            Safe Place
          </span>{' '}
          to Begin Again
        </h1>

        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Safe Place of Hope offers compassionate, professional life restoration services to help
          you heal, grow, and thrive. Whatever you&apos;re facing — you are not alone on this journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-emerald-500/30 w-full sm:w-auto justify-center"
          >
            Explore Our Services
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full border border-white/30 transition-all hover:scale-105 w-full sm:w-auto justify-center"
          >
            <Phone className="w-4 h-4" />
            Reach Out Today
          </a>
        </div>

        {/* Trust pillars */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto">
          {[
            { value: 'Confidential', label: 'Private & Safe' },
            { value: 'Compassionate', label: 'Expert Care' },
            { value: 'Community', label: 'You Belong Here' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-emerald-400 font-bold text-base">{item.value}</div>
              <div className="text-slate-400 text-xs mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave into white */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full"
        >
          <path
            d="M0 72L60 66C120 60 240 48 360 45.3C480 42.7 600 48 720 53.3C840 58.7 960 63.3 1080 61.3C1200 59.3 1320 50.7 1380 46.7L1440 43V72H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
