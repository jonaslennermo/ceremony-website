import { ceremony } from '../data/ceremony'

export default function Press() {
  const { presskit } = ceremony
  const hasPhotos = presskit.photos.length > 0
  const hasLogos = presskit.logos.length > 0

  return (
    <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <p className="section-label fade-in">Pressmaterial</p>
      <h1 className="heading-display text-4xl md:text-6xl mb-6 fade-in-delay leading-tight">
        Press
      </h1>
      <p className="font-sans font-light text-cream/60 text-base mb-16 fade-in-delay">
        Allt du behöver för att skriva om Ceremony.
      </p>

      {/* Download all */}
      {presskit.downloadAll ? (
        <div className="border border-gold/40 bg-gold/5 p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-cream text-2xl font-light mb-1">Pressmapp</h2>
            <p className="font-sans font-light text-cream/60 text-sm">Bio, foton, logotyper — allt i ett.</p>
          </div>
          <a href={presskit.downloadAll} download className="btn-primary whitespace-nowrap">
            Ladda ner pressmappen
          </a>
        </div>
      ) : (
        <div className="border border-white/10 bg-white/2 p-8 mb-16 text-center">
          <p className="font-sans font-light text-cream/40 text-sm">
            Presspaketet (ZIP) kommer snart. Kontakta oss för att få material direkt.
          </p>
        </div>
      )}

      {/* Bio */}
      <section className="mb-16 border-t border-white/5 pt-16">
        <div className="flex items-center justify-between mb-8">
          <p className="section-label mb-0">Bio</p>
          {presskit.bioPdf && (
            <a href={presskit.bioPdf} download className="btn-ghost text-xs">
              Ladda ner PDF
            </a>
          )}
        </div>
        <p className="font-sans font-light text-cream/70 text-base leading-relaxed">
          {presskit.bioShort}
        </p>
        <div className="mt-6 border-t border-white/5 pt-6">
          <p className="font-sans font-light text-cream/40 text-xs tracking-widest uppercase mb-3">English</p>
          <p className="font-sans font-light text-cream/50 text-sm leading-relaxed italic">
            {presskit.bioShortEn}
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="mb-16 border-t border-white/5 pt-16">
        <p className="section-label">Pressfoton</p>
        {hasPhotos ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {presskit.photos.map((photo, i) => (
              <div key={i} className="group relative overflow-hidden border border-white/5">
                <img
                  src={photo.thumb}
                  alt={photo.label}
                  className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={photo.full}
                    download
                    className="text-cream text-xs tracking-widest uppercase font-sans font-light border border-cream/50 px-4 py-2 hover:bg-cream hover:text-charcoal transition-all"
                  >
                    Ladda ner
                  </a>
                </div>
                <p className="text-cream/40 text-xs font-sans font-light p-2">{photo.label}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-white/5 p-10 text-center">
            <p className="font-sans font-light text-cream/40 text-sm">
              Pressfoton läggs upp snart.{' '}
              <a
                href={`mailto:${ceremony.contact.email}`}
                className="text-gold hover:text-gold-light transition-colors underline underline-offset-4"
              >
                Kontakta oss
              </a>{' '}
              för att få dem direkt.
            </p>
          </div>
        )}
      </section>

      {/* Logos */}
      <section className="mb-16 border-t border-white/5 pt-16">
        <p className="section-label">Logotyper</p>
        {hasLogos ? (
          <div className="flex flex-wrap gap-6">
            {presskit.logos.map((logo, i) => (
              <div key={i} className="border border-white/5 p-6 flex flex-col items-center gap-4 min-w-[200px]">
                <img src={logo.file} alt={logo.label} className="h-16 object-contain" />
                <a href={logo.file} download className="btn-ghost text-xs">
                  {logo.label}
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-white/5 p-10 text-center">
            <p className="font-sans font-light text-cream/40 text-sm">
              Logotyper läggs upp snart.
            </p>
          </div>
        )}
      </section>

      {/* Rider */}
      {presskit.rider && (
        <section className="border-t border-white/5 pt-16">
          <p className="section-label">Teknisk rider</p>
          <a href={presskit.rider} download className="btn-ghost">
            Ladda ner rider (PDF)
          </a>
        </section>
      )}

      {/* Contact CTA */}
      <section className="mt-20 border-t border-white/5 pt-12 text-center">
        <p className="font-sans font-light text-cream/60 text-sm mb-4">
          Saknar du något? Hör av dig direkt.
        </p>
        <a
          href={`mailto:${ceremony.contact.email}`}
          className="btn-primary"
        >
          {ceremony.contact.email}
        </a>
      </section>
    </main>
  )
}
