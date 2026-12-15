import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <p className="text-lg font-normal text-[#2D3748] mb-2">weeds.dk</p>
            <p className="text-sm text-[#718096] leading-relaxed">
              Dansk shop og uafhængig vidensplatform for lovlig hamp fra EU, nordisk
              fytokemi og fuld laboratoriegennemsigtighed.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-medium text-[#4A5568] uppercase tracking-wider mb-4">
              Udforsk
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/nyheder" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Nyheder
                </Link>
              </li>
              <li>
                <Link href="/nyheder/kategori/politik" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Politik &amp; lovgivning
                </Link>
              </li>
              <li>
                <Link href="/nyheder/kategori/social" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Social &amp; kultur
                </Link>
              </li>
              <li>
                <Link href="/nyheder/kategori/forskning" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Forskning &amp; videnskab
                </Link>
              </li>
              <li>
                <Link href="/nyheder/kategori/cannabinoider" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Cannabinoider
                </Link>
              </li>
              <li>
                <Link href="/historie/kriminalisering-1930-1961" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Historisk dossier (1930–1961)
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/guides/brug" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Dosering og sikkerhed
                </Link>
              </li>
              <li>
                <Link href="/guides/indtag" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Indtagelsesformer
                </Link>
              </li>
              <li>
                <Link href="/guides/kategori/brug" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Guides: Brug
                </Link>
              </li>
              <li>
                <Link href="/guides/kategori/indtag" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Guides: Indtag
                </Link>
              </li>
              <li>
                <Link href="/media" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Media
                </Link>
              </li>
              <li>
                <Link href="/media/profiler" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Blå Bog-profiler
                </Link>
              </li>
              <li>
                <Link href="/redaktoeren" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Redaktøren
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-medium text-[#4A5568] uppercase tracking-wider mb-4">
              Compliance &amp; privatliv
            </p>
            <ul className="space-y-2 text-sm mb-4">
              <li>
                <Link href="/privatlivspolitik" className="text-[#718096] hover:text-[#2D3748] transition-colors">
                  Privatlivspolitik
                </Link>
              </li>
            </ul>
            <p className="text-xs text-[#718096] leading-relaxed">
              Alle produkter overholder gældende danske og europæiske regler med THC-indhold under
              den tilladte grænseværdi. Produkterne er ikke beregnet til at diagnosticere,
              behandle, helbrede eller forebygge sygdomme.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#E2E8F0] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#718096]">
            © {currentYear} weeds.dk — Dansk shop og vidensplatform for lovlig hamp fra EU
          </p>
          <p className="text-xs text-[#718096]">
            Laboratorietestede partier • Fuld sporbarhed og EU-compliance
          </p>
        </div>
      </div>
    </footer>
  );
}
