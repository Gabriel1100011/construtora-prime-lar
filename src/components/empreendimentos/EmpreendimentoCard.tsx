import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Empreendimento } from '@/types/empreendimento';
import { STATUS_LABELS } from '@/data/empreendimentos';
import styles from './EmpreendimentoCard.module.css';

interface EmpreendimentoCardProps {
  empreendimento: Empreendimento;
  featured?: boolean;
}

export function EmpreendimentoCard({ empreendimento, featured = false }: EmpreendimentoCardProps) {
  const statusClass =
    empreendimento.status === 'em-obras'
      ? styles.statusObras
      : empreendimento.status === 'pronto'
        ? styles.statusPronto
        : styles.statusLancamento;

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      <Link
        href={`/empreendimentos/${empreendimento.slug}`}
        className={styles.mediaLink}
        aria-label={`Ver detalhes do ${empreendimento.nome}`}
      >
        <img
          src={empreendimento.imagens.cardThumbnail}
          alt={`Fachada do ${empreendimento.nome}`}
          className={styles.image}
          loading={featured ? 'eager' : 'lazy'}
        />
        <span className={`${styles.statusTag} ${statusClass}`}>
          {STATUS_LABELS[empreendimento.status]}
        </span>
      </Link>

      <div className={styles.body}>
        <div className={styles.location}>
          <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
          <span>
            {empreendimento.endereco.bairro} • {empreendimento.endereco.cidade},{' '}
            {empreendimento.endereco.estado}
          </span>
        </div>

        <h3 className={styles.title}>
          <Link href={`/empreendimentos/${empreendimento.slug}`}>{empreendimento.nome}</Link>
        </h3>

        <p className={styles.description}>{empreendimento.descricaoCurta}</p>

        <dl className={styles.specs}>
          {empreendimento.resumoSpecs.slice(0, 3).map((spec) => (
            <div key={spec.label} className={styles.specItem}>
              <dt className={styles.specLabel}>{spec.label}</dt>
              <dd className={`${styles.specValue} tabular-nums`}>{spec.valor}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.footer}>
          <Link
            href={`/empreendimentos/${empreendimento.slug}`}
            className={styles.ctaLink}
          >
            <span>Explorar empreendimento</span>
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
