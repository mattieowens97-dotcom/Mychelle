const testimonials = [
  {
    quote:
      'Safe Place of Hope gave me the tools and the courage to walk out of addiction. I finally feel like myself again after years of struggling alone.',
    name: 'M. Thompson',
    service: 'Addiction Recovery',
    initials: 'MT',
    color: 'emerald',
  },
  {
    quote:
      'The grief counseling sessions helped me process the loss of my husband in a way I never thought possible. I found hope and peace again.',
    name: 'D. Williams',
    service: 'Grief Counseling',
    initials: 'DW',
    color: 'purple',
  },
  {
    quote:
      'My life coach helped me find my purpose after I felt completely lost. She saw potential in me that I could not see in myself.',
    name: 'J. Parker',
    service: 'Life Coaching',
    initials: 'JP',
    color: 'amber',
  },
]

const colorMap: Record<string, { bg: string; quote: string; initials: string }> = {
  emerald: { bg: 'bg-emerald-50', quote: 'text-emerald-400', initials: 'bg-emerald-600' },
  purple: { bg: 'bg-purple-50', quote: 'text-purple-400', initials: 'bg-purple-600' },
  amber: { bg: 'bg-amber-50', quote: 'text-amber-400', initials: 'bg-amber-500' },
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-slate-800">
            Stories of <span className="text-emerald-600">Hope</span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Real transformations from real people who found their path to restoration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => {
            const c = colorMap[t.color]
            return (
              <div key={t.name} className={`${c.bg} rounded-2xl p-8 flex flex-col`}>
                <div
                  className={`text-7xl font-serif ${c.quote} leading-none mb-3 opacity-50 select-none`}
                >
                  &ldquo;
                </div>
                <p className="text-slate-700 leading-relaxed flex-1">{t.quote}</p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-black/5">
                  <div
                    className={`w-10 h-10 ${c.initials} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.service}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
