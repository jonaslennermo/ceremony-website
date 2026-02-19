import { ceremony } from '../data/ceremony'

export default function Shows() {
  const hasShows = ceremony.shows.length > 0

  return (
    <main className="pt-32 pb-24 px-6 max-w-3xl mx-auto">
      <p className="section-label fade-in">Live</p>
      <h1 className="heading-display text-4xl md:text-6xl mb-16 fade-in-delay leading-tight">
        Spelningar
      </h1>

      {hasShows ? (
        <ul className="space-y-0 divide-y divide-white/5">
          {ceremony.shows.map((show, i) => (
            <li key={i} className="py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="font-serif text-cream text-2xl font-light mb-1">
                  {new Date(show.date).toLocaleDateString('sv-SE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <p className="font-sans font-light text-cream/60 text-sm">
                  {show.venue} — {show.city}, {show.country}
                </p>
              </div>
              {show.ticketUrl && (
                <a
                  href={show.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost self-start md:self-auto"
                >
                  Biljetter
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="border border-white/5 p-12 text-center">
          <p className="font-serif text-cream/50 text-xl font-light italic mb-4">
            Inga spelningar annonserade just nu.
          </p>
          <p className="font-sans font-light text-cream/35 text-sm">
            Följ oss eller kontakta oss för att hålla dig uppdaterad.
          </p>
        </div>
      )}
    </main>
  )
}
