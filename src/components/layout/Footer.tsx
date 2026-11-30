import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '@/data/brand';
import { EMPREENDIMENTOS } from '@/data/empreendimentos';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" aria-label={BRAND.name}>
              <img
                src={BRAND.logoLight}
                alt={BRAND.name}
                className={styles.logo}
                width={186}
                height={57}
              />
            </Link>
            <p className={styles.tagline}>{BRAND.tagline}</p>
          </div>

          <div>
            <h2 className={styles.heading}>Navegação</h2>
            <ul className={styles.list}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Empreendimentos</h2>
            <ul className={styles.list}>
              {EMPREENDIMENTOS.map((emp) => (
                <li key={emp.slug}>
                  <Link href={`/empreendimentos/${emp.slug}`} className={styles.link}>
                    {emp.nome} — {emp.endereco.bairro}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/empreendimentos" className={styles.linkMuted}>
                  Ver portfólio completo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Atendimento</h2>
            <ul className={styles.contactList}>
              <li>
                <a
                  href={buildWhatsAppUrl('Olá! Gostaria de falar com a equipe da Construtora Prime Lar.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tabular-nums">{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className={styles.contactLink}>
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li className={styles.contactInfo}>
                <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {BRAND.city} – {BRAND.state}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.legalBar}>
          <p className={styles.legalText}>{BRAND.defaultLegalNotice}</p>
          <p className={styles.copyright}>
            © {year} {BRAND.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
