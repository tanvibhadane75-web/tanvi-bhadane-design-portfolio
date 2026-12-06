'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { profile } from '@/lib/content';
import { ThemeToggle } from '@/components/theme-toggle';

const links = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function isLinkActive(href: string) {
    if (href === '/') return pathname === '/';
    if (href === '/work') return pathname === '/work' || pathname.startsWith('/projects');
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      className={`site-nav fixed inset-x-0 top-0 z-50 backdrop-blur-sm transition-all duration-300 ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <nav
        className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-3.5 md:flex md:items-center md:justify-between md:px-8"
        aria-label="Main"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="site-nav-brand font-hand text-2xl leading-none transition-transform duration-300 hover:-rotate-2"
        >
          {profile.name}
          <span className="sr-only"> — home</span>
        </Link>

        <div className="flex items-center gap-2.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="theme-toggle-btn inline-flex min-h-9 items-center gap-1.5 border px-3 py-1.5 text-xs tracking-wide"
            aria-controls="portfolio-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
            <span aria-hidden="true" className={`transition-transform duration-300 ${menuOpen ? 'rotate-45' : ''}`}>
              +
            </span>
          </button>
        </div>

        <div className="hidden md:flex md:items-center md:gap-8">
          <ul className="flex items-center gap-8">
            {links.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`site-nav-link inline-block py-1 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                      isActive ? 'is-active' : ''
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`site-nav-underline absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </div>

        <ul
          id="portfolio-navigation"
          className={`${menuOpen ? 'grid' : 'hidden'} theme-divider col-span-2 grid-cols-2 gap-x-4 gap-y-3 border-t pt-3 text-center sm:grid-cols-4 md:hidden`}
        >
          {links.map((link) => {
            const isActive = isLinkActive(link.href);
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`site-nav-link inline-block py-1.5 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'is-active underline decoration-2 underline-offset-4' : ''
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
