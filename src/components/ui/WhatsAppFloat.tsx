'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/data/brand';
import styles from './WhatsAppFloat.module.css';

export function WhatsAppFloat() {
  const pathname = usePathname();

  const message = pathname.includes('edificio-maria-alice')
    ? 'Olá! Vim pelo site da Construtora Prime Lar e gostaria de mais informações sobre o Edifício Maria Alice.'
    : 'Olá! Vim pelo site da Construtora Prime Lar e gostaria de falar com um consultor.';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatBtn}
      aria-label="Conversar pelo WhatsApp com a Construtora Prime Lar"
    >
      <MessageCircle size={20} strokeWidth={1.9} aria-hidden="true" />
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
