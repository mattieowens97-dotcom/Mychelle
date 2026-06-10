const stats = [
  { value: '7+', label: 'Specialized Services' },
  { value: '100%', label: 'Confidential Care' },
  { value: '24/7', label: 'Support Available' },
  { value: 'Free', label: 'Initial Consultation' },
]

export default function Impact() {
  return (
    <section className="py-20 bg-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Restoration Is Possible</h2>
          <p className="mt-2 text-emerald-200 text-lg">
            You deserve the support to live fully, freely, and on purpose.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-emerald-100 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
