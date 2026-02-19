import { ceremony } from '../data/ceremony'

export default function Contact() {
  const { contact } = ceremony

  return (
    <main className="pt-32 pb-24 px-6 max-w-2xl mx-auto">
      <p className="section-label fade-in">Kontakt</p>
      <h1 className="heading-display text-4xl md:text-6xl mb-16 fade-in-delay leading-tight">
        Hör av dig.
      </h1>

      <div className="space-y-12">
        {/* Email */}
        <div className="border-t border-white/5 pt-10">
          <p className="section-label mb-4">E-post</p>
          <a
            href={`mailto:${contact.email}`}
            className="font-serif text-cream text-2xl md:text-3xl font-light hover:text-gold transition-colors duration-300"
          >
            {contact.email}
          </a>
        </div>

        {/* Instagram */}
        {contact.instagram && (
          <div className="border-t border-white/5 pt-10">
            <p className="section-label mb-4">Instagram</p>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif text-cream text-2xl md:text-3xl font-light hover:text-gold transition-colors duration-300"
            >
              {contact.instagramHandle || contact.instagram}
            </a>
          </div>
        )}

        {/* Press CTA */}
        <div className="border-t border-white/5 pt-10">
          <p className="section-label mb-4">Journalist?</p>
          <p className="font-sans font-light text-cream/60 text-sm leading-relaxed mb-6">
            Hitta bio, pressfoton, logotyper och allt du behöver på vår presssida.
          </p>
          <a href="/press" className="btn-primary">
            Pressmaterial
          </a>
        </div>
      </div>
    </main>
  )
}
