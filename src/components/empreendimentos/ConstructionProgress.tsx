import type { Empreendimento } from '@/types/empreendimento';
import styles from './ConstructionProgress.module.css';

interface ConstructionProgressProps {
  obra: NonNullable<Empreendimento['obra']>;
  empreendimentoNome: string;
}

export function ConstructionProgress({ obra, empreendimentoNome }: ConstructionProgressProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.summary}>
        <span className="eyebrow">Acompanhamento de Obra</span>
        <h2 className={styles.heading}>Estágio da Obra</h2>
        <p className={styles.sub}>{obra.atualizadoEm}</p>

        <div className={styles.overallCard}>
          <div className={styles.overallRow}>
            <span className={styles.overallLabel}>Evolução Geral — {empreendimentoNome}</span>
            <span className={`${styles.overallValue} tabular-nums`}>{obra.percentualGeral}%</span>
          </div>
          <div
            className={styles.overallTrack}
            role="progressbar"
            aria-valuenow={obra.percentualGeral}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Evolução geral da obra: ${obra.percentualGeral}%`}
          >
            <div
              className={styles.overallFill}
              style={{ width: `${Math.min(100, Math.max(0, obra.percentualGeral))}%` }}
            />
          </div>
        </div>
      </div>

      <div className={styles.stages}>
        {obra.etapas.map((etapa, idx) => (
          <div key={etapa.nome} className={styles.stageItem}>
            <div className={styles.stageHeader}>
              <div className={styles.stageTitleGroup}>
                <span className={`${styles.stageIndex} tabular-nums`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className={styles.stageName}>{etapa.nome}</span>
              </div>
              <span className={`${styles.stagePercent} tabular-nums`}>{etapa.percentual}%</span>
            </div>
            <div
              className={styles.stageTrack}
              role="progressbar"
              aria-valuenow={etapa.percentual}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${etapa.nome}: ${etapa.percentual}% concluído`}
            >
              <div
                className={styles.stageFill}
                style={{ width: `${Math.min(100, Math.max(0, etapa.percentual))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
