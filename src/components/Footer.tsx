import { ceremony } from '../data/ceremony'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-32">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-serif text-cream/40 text-sm tracking-[0.2em] uppercase">
          Ceremony
        </span>
        <span className="text-cream/25 text-xs font-sans font-light">
          {ceremony.contact.email}
        </span>
        <span className="text-cream/20 text-xs font-sans font-light">
          &copy; {new Date().getFullYear()} Ceremony
        </span>
      </div>
    </footer>
  )
}
