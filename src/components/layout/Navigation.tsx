'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type DropdownKey = 'nyheder' | 'guides' | null;

const NYHEDER_LINKS = [
  { href: '/nyheder', label: 'Alle nyheder' },
  { href: '/nyheder/kategori/politik', label: 'Politik & lovgivning' },
  { href: '/nyheder/kategori/social', label: 'Social & kultur' },
  { href: '/nyheder/kategori/forskning', label: 'Forskning & videnskab' },
  { href: '/nyheder/kategori/cannabinoider', label: 'Cannabinoider' },
  { href: '/historie/kriminalisering-1930-1961', label: 'Historisk dossier' },
];

const GUIDES_LINKS = [
  { href: '/guides', label: 'Alle guides' },
  { href: '/guides/brug', label: 'Dosering & sikkerhed' },
  { href: '/guides/indtag', label: 'Indtagelse & biotilgængelighed' },
  { href: '/guides/kategori/brug', label: 'Guides: Brug' },
  { href: '/guides/kategori/indtag', label: 'Guides: Indtag' },
];

export default function Navigation() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const nyhederButtonRef = useRef<HTMLButtonElement | null>(null);
  const guidesButtonRef = useRef<HTMLButtonElement | null>(null);

  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNyheder =
    pathname?.startsWith('/nyheder') ||
    pathname?.startsWith('/journal') ||
    pathname?.startsWith('/historie');
  const isGuides = pathname?.startsWith('/guides');
  const isMedia = pathname?.startsWith('/media');
  const isRedaktoeren =
    pathname?.startsWith('/redaktoeren') ||
    pathname?.startsWith('/editor') ||
    pathname?.startsWith('/redaktionen');
  const isShop = pathname?.startsWith('/shop') || pathname?.startsWith('/checkout');

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close dropdown / mobile menu on outside click or Escape
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openDropdown === 'nyheder') {
          setOpenDropdown(null);
          nyhederButtonRef.current?.focus();
        } else if (openDropdown === 'guides') {
          setOpenDropdown(null);
          guidesButtonRef.current?.focus();
        } else if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown, mobileOpen]);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleMouseEnter = (key: Exclude<DropdownKey, null>) => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setOpenDropdown(key);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      setOpenDropdown(null);
    }
  };

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Hovednavigation"
      className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeAll}
          className="text-lg font-light tracking-wide text-[#2D3748]"
        >
          weeds<span className="font-medium">.dk</span>
        </Link>

        {/* Single Mobile Toggle Button (no duplicate menu markup per SR-04) */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-[#2D3748] hover:bg-[#E2E8F0]/50 transition-colors"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation-list"
          aria-label={mobileOpen ? 'Luk menu' : 'Åbn menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* Single Responsive Navigation List */}
        <ul
          id="primary-navigation-list"
          className={`${
            mobileOpen ? 'flex' : 'hidden'
          } md:flex w-full md:w-auto flex-col md:flex-row md:items-center gap-3 md:gap-7 text-sm pt-3 md:pt-0 border-t md:border-t-0 border-[#E2E8F0]`}
        >
          {/* Nyheder Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => handleMouseEnter('nyheder')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center justify-between md:justify-start gap-1">
              <Link
                href="/nyheder"
                onClick={closeAll}
                className={`py-1 transition-colors ${
                  isNyheder
                    ? 'text-[#2D3748] font-medium'
                    : 'text-[#718096] hover:text-[#2D3748]'
                }`}
              >
                Nyheder
              </Link>
              <button
                ref={nyhederButtonRef}
                type="button"
                aria-expanded={openDropdown === 'nyheder'}
                aria-controls="nav-dropdown-nyheder"
                aria-label="Vis undermenu for Nyheder"
                onClick={() => toggleDropdown('nyheder')}
                className="p-1 text-[#718096] hover:text-[#2D3748] rounded transition-colors"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'nyheder' ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div
              id="nav-dropdown-nyheder"
              className={`${
                openDropdown === 'nyheder' ? 'block' : 'hidden'
              } md:absolute md:left-0 md:top-full md:pt-2 md:w-60 z-50`}
            >
              <ul className="bg-[#FAF9F6] md:border md:border-[#E2E8F0] md:rounded-lg md:shadow-sm py-2 pl-3 md:pl-0 border-l md:border-l border-[#E2E8F0] space-y-0.5">
                {NYHEDER_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className={`block px-3.5 py-2 text-sm transition-colors ${
                          active
                            ? 'text-[#2D3748] font-medium bg-[#E2E8F0]/40'
                            : 'text-[#4A5568] hover:text-[#2D3748] hover:bg-[#E2E8F0]/30'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>

          {/* Guides Dropdown */}
          <li
            className="relative"
            onMouseEnter={() => handleMouseEnter('guides')}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center justify-between md:justify-start gap-1">
              <Link
                href="/guides"
                onClick={closeAll}
                className={`py-1 transition-colors ${
                  isGuides
                    ? 'text-[#2D3748] font-medium'
                    : 'text-[#718096] hover:text-[#2D3748]'
                }`}
              >
                Guides
              </Link>
              <button
                ref={guidesButtonRef}
                type="button"
                aria-expanded={openDropdown === 'guides'}
                aria-controls="nav-dropdown-guides"
                aria-label="Vis undermenu for Guides"
                onClick={() => toggleDropdown('guides')}
                className="p-1 text-[#718096] hover:text-[#2D3748] rounded transition-colors"
              >
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'guides' ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div
              id="nav-dropdown-guides"
              className={`${
                openDropdown === 'guides' ? 'block' : 'hidden'
              } md:absolute md:left-0 md:top-full md:pt-2 md:w-64 z-50`}
            >
              <ul className="bg-[#FAF9F6] md:border md:border-[#E2E8F0] md:rounded-lg md:shadow-sm py-2 pl-3 md:pl-0 border-l md:border-l border-[#E2E8F0] space-y-0.5">
                {GUIDES_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAll}
                        className={`block px-3.5 py-2 text-sm transition-colors ${
                          active
                            ? 'text-[#2D3748] font-medium bg-[#E2E8F0]/40'
                            : 'text-[#4A5568] hover:text-[#2D3748] hover:bg-[#E2E8F0]/30'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>

          {/* Media */}
          <li>
            <Link
              href="/media"
              onClick={closeAll}
              className={`block py-1 transition-colors ${
                isMedia
                  ? 'text-[#2D3748] font-medium'
                  : 'text-[#718096] hover:text-[#2D3748]'
              }`}
            >
              Media
            </Link>
          </li>

          {/* Redaktøren */}
          <li>
            <Link
              href="/redaktoeren"
              onClick={closeAll}
              className={`block py-1 transition-colors ${
                isRedaktoeren
                  ? 'text-[#2D3748] font-medium'
                  : 'text-[#718096] hover:text-[#2D3748]'
              }`}
            >
              Redaktøren
            </Link>
          </li>

          {/* Shop (subtle Scandinavian highlight) */}
          <li>
            <Link
              href="/shop"
              onClick={closeAll}
              className={`inline-block px-3.5 py-1.5 rounded-full border transition-colors ${
                isShop
                  ? 'border-[#2D3748] bg-[#2D3748] text-[#FAF9F6] font-medium'
                  : 'border-[#9CAF88]/60 bg-[#9CAF88]/10 text-[#2D3748] hover:bg-[#9CAF88]/20'
              }`}
            >
              Shop
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
