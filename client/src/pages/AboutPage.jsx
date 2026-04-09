import { Link } from 'react-router-dom'

const TIMELINE = [
  { year: 'The Beginning (1994)', desc: 'Bhagwati Book Centre was established by our founders to provide premium quality books to readers across India.' },
  { year: 'National Expansion (2005)', desc: 'We expanded our operations to a state-of-the-art distribution center, reaching readers nationwide.' },
  { year: 'Quality Standards (2018)', desc: 'Recognised as an industry leader with international quality certifications and literary awards.' },
]

const PILLARS = [
  { color: 'bg-indigo-600', icon: '📖', title: 'Quality Content', desc: 'Quality isn\'t just a promise; it\'s our culture. Every single book we curate undergoes rigorous review to ensure it meets our high standards.' },
  { color: 'bg-amber-500', icon: '⭐', title: 'Premium Selection', desc: 'We source the finest editions and titles, always striving to elevate the reading experience globally to stand out anywhere in the world.' },
  { color: 'bg-emerald-500', icon: '🌿', title: 'Eco-Friendly Printing', desc: 'Committed to sustainability, we partner with publishers who use eco-conscious materials and printing processes for a cleaner environment.' },
]

const STATS = [
  { val: '30+', label: 'Years Experience' },
  { val: '5000+', label: 'Books' },
  { val: '12M+', label: 'Happy Readers' },
  { val: '100%', label: 'Satisfaction' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero */}
      <section
        className="relative bg-gray-900 text-white py-14 sm:py-24 px-4 overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1481627546652-09836f699757?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-indigo-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center bg-amber-600 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5 font-serif uppercase tracking-widest">
            📚 EST. 1994 · BATHINDA, PUNJAB
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl font-serif">
            Empowering Minds through Every Page
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-xl font-medium">
            Celebrating three decades of literary excellence, quality, and customer trust.
          </p>
        </div>
      </section>

      {/* Our Legacy */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-serif">Our Legacy of Excellence</h2>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                Since our inception in 1994, Bhagwati Book Centre has been at the forefront of the publishing and book industry. What started as a small family-run bookstore has transformed into a national leader in high-quality literature distribution, driven by a relentless pursuit of customer satisfaction.
              </p>
              {/* Timeline */}
              <div className="flex flex-col gap-8">
                {TIMELINE.map((t, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div className="w-9 h-9 bg-indigo-800 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                        <span className="text-white text-xs font-bold">{i + 1}</span>
                      </div>
                      {i < TIMELINE.length - 1 && <div className="w-0.5 flex-1 bg-indigo-100 mt-2" />}
                    </div>
                    <div className="pb-6">
                      <h3 className="text-gray-900 font-bold text-lg mb-1 font-serif">{t.year}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <img
                src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80"
                alt="Bhagwati Book Centre readers in our reading lounge"
                loading="lazy"
                className="rounded-3xl object-cover h-48 sm:h-64 w-full shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80"
                alt="Bhagwati Book Centre distribution center"
                loading="lazy"
                className="rounded-3xl object-cover h-48 sm:h-64 w-full shadow-lg translate-y-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy */}
      <section className="py-10 sm:py-20 bg-[#f8f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 font-serif">Core Philosophy</h2>
            <div className="w-12 h-1.5 bg-amber-600 rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {PILLARS.map(pillar => (
              <div key={pillar.title} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className={`w-14 h-14 ${pillar.color} rounded-2xl flex items-center justify-center text-white text-2xl mb-6 shadow-lg`} aria-hidden="true">
                  {pillar.icon}
                </div>
                <h3 className="text-gray-900 font-bold text-xl mb-4 font-serif">{pillar.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-20 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-5xl font-bold text-amber-400 mb-2 font-serif">{s.val}</div>
                <div className="text-indigo-200 text-xs sm:text-sm uppercase tracking-widest font-bold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
