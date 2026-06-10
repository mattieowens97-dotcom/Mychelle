import { CheckCircle2, Sparkles } from 'lucide-react'

const values = [
  'Grounded in faith, compassion, and dignity',
  'Confidential and judgment-free environment',
  'Holistic approach to mind, body, and spirit',
  'Community-centered care that lifts everyone',
  'Experienced professionals who truly listen',
  'Services accessible to all who need them',
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual panel */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-10 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-36 h-36 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/3" />

              <Sparkles className="w-10 h-10 text-amber-300 mb-5 relative z-10" />
              <h3 className="text-3xl font-bold mb-4 relative z-10">Our Mission</h3>
              <p className="text-emerald-100 text-lg leading-relaxed relative z-10">
                &ldquo;To create a safe and nurturing space where every individual can experience
                healing, restoration, and the freedom to live their best life — empowered by hope
                and supported by community.&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-white/20 relative z-10">
                <p className="text-sm text-emerald-200">
                  Founded with love and purpose to serve our community
                </p>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-4 shadow-xl border border-slate-100">
              <div className="text-3xl font-bold text-emerald-600">100%</div>
              <div className="text-xs text-slate-500 mt-0.5">Confidential</div>
            </div>
            <div className="absolute -top-5 -left-5 bg-amber-500 rounded-2xl p-4 shadow-xl text-white">
              <div className="text-3xl font-bold">Free</div>
              <div className="text-xs text-amber-100 mt-0.5">Consultation</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">
              Who We Are
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold text-slate-800 leading-tight mb-6">
              More Than Services —
              <br />
              <span className="text-emerald-600">We Are Family</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-5">
              Safe Place of Hope was born from a deep desire to see lives transformed. We believe
              that every person, regardless of their past or present circumstances, deserves access
              to professional, compassionate support.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Our team of dedicated professionals brings years of experience across counseling, life
              coaching, ministry, and community development. We walk alongside you — not ahead of
              you — as you take each step forward.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((value) => (
                <div key={value} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{value}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block mt-8 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Start Your Journey
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
