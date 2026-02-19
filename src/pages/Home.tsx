import { Link } from 'react-router-dom'
import { ceremony } from '../data/ceremony'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-40 pb-32">
        <p className="section-label fade-in">Stockholm, Sverige</p>

        <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl mb-8 max-w-3xl leading-tight fade-in-delay">
          {ceremony.name}
        </h1>

        <p className="font-serif text-cream/60 text-xl md:text-2xl font-light italic max-w-xl mx-auto leading-relaxed fade-in-delay">
          {ceremony.tagline}
        </p>

        <div className="mt-16 w-px h-16 bg-gold/40 mx-auto fade-in-delay-2" />
      </section>

      {/* Concept intro */}
      <section className="max-w-2xl mx-auto px-6 pb-24 text-center fade-in-delay-2">
        <p className="font-sans font-light text-cream/70 text-base md:text-lg leading-relaxed">
          {ceremony.conceptShort}
        </p>
        <Link to="/om" className="btn-ghost mt-10 inline-block">
          Läs mer
        </Link>
      </section>

      {/* Divider quote */}
      <section className="border-t border-b border-white/5 py-20 px-6 text-center">
        <blockquote className="font-serif text-2xl md:text-3xl text-cream/80 font-light italic max-w-2xl mx-auto leading-relaxed">
          "Varje konsert är en ceremoni. Musiken skapas bara en gång — med dig."
        </blockquote>
      </section>

      {/* CTA to press */}
      <section className="max-w-5xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <p className="section-label">För journalister</p>
          <h2 className="heading-display text-3xl md:text-4xl">Allt du behöver, på ett ställe.</h2>
        </div>
        <Link to="/press" className="btn-primary whitespace-nowrap">
          Pressmaterial
        </Link>
      </section>
    </main>
  )
}
