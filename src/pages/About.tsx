import { ceremony } from '../data/ceremony'

export default function About() {
  return (
    <main className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
      <p className="section-label fade-in">Om Ceremony</p>

      <h1 className="heading-display text-4xl md:text-6xl mb-16 fade-in-delay leading-tight">
        En ceremoni som skapas — bara för dig, bara nu.
      </h1>

      {/* Concept */}
      <section className="mb-20 fade-in-delay">
        <div className="space-y-6 font-sans font-light text-cream/75 text-base md:text-lg leading-relaxed whitespace-pre-line">
          {ceremony.conceptLong.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* Sound */}
      <section className="mb-20 border-t border-white/5 pt-16">
        <p className="section-label">Soundet</p>
        <p className="font-sans font-light text-cream/75 text-base md:text-lg leading-relaxed">
          {ceremony.sound}
        </p>
      </section>

      {/* Inspirations */}
      <section className="mb-20 border-t border-white/5 pt-16">
        <p className="section-label">Inspirationskällor</p>
        <ul className="space-y-8">
          {ceremony.inspirations.map((insp) => (
            <li key={insp.name}>
              <h3 className="font-serif text-cream text-2xl font-light mb-2">{insp.name}</h3>
              <p className="font-sans font-light text-cream/60 text-sm leading-relaxed">{insp.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Members */}
      <section className="border-t border-white/5 pt-16">
        <p className="section-label">Medlemmar</p>
        <div className="grid md:grid-cols-2 gap-10">
          {ceremony.members.map((member) => (
            <div key={member.name} className="border border-white/5 p-8">
              <h3 className="font-serif text-cream text-2xl font-light mb-1">{member.name}</h3>
              <p className="text-gold text-xs tracking-widest uppercase font-sans font-light mb-4">{member.role}</p>
              <p className="font-sans font-light text-cream/60 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
