'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Empreendimento, EmpreendimentoStatus } from '@/types/empreendimento';
import { STATUS_LABELS } from '@/data/empreendimentos';
import { EmpreendimentoCard } from './EmpreendimentoCard';
import styles from './EmpreendimentoCatalog.module.css';

interface EmpreendimentoCatalogProps {
  empreendimentos: Empreendimento[];
}

type FilterValue = 'todos' | EmpreendimentoStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'em-obras', label: STATUS_LABELS['em-obras'] },
  { value: 'lancamento', label: STATUS_LABELS.lancamento },
  { value: 'pronto', label: STATUS_LABELS.pronto },
];

export function EmpreendimentoCatalog({ empreendimentos }: EmpreendimentoCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('todos');

  const filtered =
    activeFilter === 'todos'
      ? empreendimentos
      : empreendimentos.filter((item) => item.status === activeFilter);

  return (
    <div className={styles.wrapper}>
      <div className={styles.filterBar} role="tablist" aria-label="Filtrar empreendimentos por estágio">
        {FILTERS.map((filter) => {
          const count =
            filter.value === 'todos'
              ? empreendimentos.length
              : empreendimentos.filter((e) => e.status === filter.value).length;
          const active = activeFilter === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveFilter(filter.value)}
            >
              <span>{filter.label}</span>
              <span className={`${styles.count} tabular-nums`}>{count}</span>
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div className={styles.list}>
          {filtered.map((emp, idx) => (
            <EmpreendimentoCard
              key={emp.slug}
              empreendimento={emp}
              featured={idx === 0 && filtered.length === 1}
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h3 className={styles.emptyTitle}>Portfólio em atualização nesta categoria</h3>
          <p className={styles.emptyText}>
            Estamos atualizando nosso catálogo digital com projetos entregues e novos lançamentos da
            Construtora Prime Lar. Deixe seu contato para receber em primeira mão as próximas
            oportunidades ou conheça agora o Edifício Maria Alice.
          </p>
          <div className={styles.emptyActions}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setActiveFilter('todos')}
            >
              Ver todos os empreendimentos
            </button>
            <Link href="/contato" className="btn btn-primary">
              <span>Cadastrar interesse</span>
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
