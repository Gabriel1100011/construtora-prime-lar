'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS } from '@/data/brand';
import styles from './Header.module.css';

export function Header() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const menuOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPathname(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={`${BRAND.name} — Página inicial`}>
          <img
            src={BRAND.logoDark}
            alt={BRAND.name}
            className={styles.logo}
            width={176}
            height={54}
          />
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a
            href={`tel:+${BRAND.phoneDigits}`}
            className={styles.phoneLink}
            aria-label={`Ligar para ${BRAND.phoneDisplay}`}
          >
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="tabular-nums">{BRAND.phoneDisplay}</span>
          </a>
          <Link href="/contato" className={`btn btn-primary ${styles.ctaBtn}`}>
            Agendar Visita
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
          >
            {menuOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className={styles.mobileDrawer}>
          <div className="container">
            <ul className={styles.mobileNavList}>
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ''}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className={styles.mobileFooter}>
              <a href={`tel:+${BRAND.phoneDigits}`} className={styles.mobilePhone}>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className="tabular-nums">{BRAND.phoneDisplay}</span>
              </a>
              <Link href="/contato" className="btn btn-primary" style={{ width: '100%' }}>
                Agendar Visita
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
