import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-stone-900 w-full py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <Link href="/" className="inline-block" aria-label="WIN Instituut — naar home">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <filter id="win-on-dark" colorInterpolationFilters="sRGB">
                {/* Lighten navy lettering while retaining the warm gold accents. */}
                <feColorMatrix type="matrix" values="
                  -0.65 0 0.65 0 0.95
                  -0.95 0 0.95 0 0.94
                  -1.65 0 1.65 0 0.92
                  0 0 0 1 0" />
              </filter>
            </svg>
            <Image
              src="/brand/win-transparant.webp"
              alt="WIN Instituut"
              width={512}
              height={512}
              className="h-28 w-auto"
              style={{ filter: "url(#win-on-dark)" }}
            />
          </Link>
          <p className="text-stone-400 text-sm leading-relaxed">
            Lijf &amp; Brein in lijn. Integratief, psychofysiek en systemisch.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-white font-bold text-sm mb-2">Diensten</span>
            <Link
              href="/aanbod"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              Alle diensten
            </Link>
            <Link
              href="/coaching"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              PTC | Psychofysieke Training &amp; Coaching
            </Link>
            <Link
              href="/mentorschap"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              ISM | Integratief &amp; Systemische Mentoring
            </Link>
            <Link
              href="/organisaties"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              Consultancy
            </Link>
            <Link href="/workshops" className="text-stone-400 text-sm hover:text-win-gold transition-colors">
              Workshops, clinics &amp; events
            </Link>
            <Link href="/opleidingen" className="text-stone-400 text-sm hover:text-win-gold transition-colors">
              Opleidingen
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white font-bold text-sm mb-2">Over WIN</span>
            <Link href="/methodiek" className="text-stone-400 text-sm hover:text-win-gold transition-colors">
              Methodiek
            </Link>
            <Link href="/wininstituut" className="text-stone-400 text-sm hover:text-win-gold transition-colors">
              Reza en WIN
            </Link>
            <Link
              href="/kennisinstituut"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              Kennisinstituut
            </Link>
            <Link
              href="/weerbaarheidsmentor"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              De Mentor
            </Link>
            <Link
              href="/ontwikkellijn"
              className="text-stone-400 text-sm hover:text-win-gold transition-colors"
            >
              Ontwikkellijn
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <span className="text-white font-bold text-sm">Locatie</span>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Zuiderinslag+8N%2C+3871+MR+Hoevelaken"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-start gap-2 text-stone-400 text-sm hover:text-win-gold transition-colors"
          >
            <svg
              className="w-4 h-4 mt-0.5 shrink-0 text-win-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span>
              Zuiderinslag 8N
              <br />
              3871 MR Hoevelaken
              <span className="block mt-1 text-xs text-stone-400 group-hover:text-win-gold">
                Bekijk op Google Maps →
              </span>
            </span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-stone-800/50 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <p className="text-stone-400 text-xs text-center md:text-left">
          © {new Date().getFullYear()} Weerbaarheids Instituut Nederland.
          Integratief · Psychofysiek · Systemisch.
        </p>
        <p className="text-stone-400 text-xs text-center md:text-right">
          KVK: 50946315
        </p>
      </div>
    </footer>
  );
}
