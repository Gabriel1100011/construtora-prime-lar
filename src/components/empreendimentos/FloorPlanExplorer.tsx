'use client';

import { useState, useEffect } from 'react';
import { Maximize2, X, Check, MessageCircle } from 'lucide-react';
import type { Tipologia } from '@/types/empreendimento';
import { buildWhatsAppUrl } from '@/data/brand';
import styles from './FloorPlanExplorer.module.css';

interface FloorPlanExplorerProps {
  empreendimentoNome: string;
  tipologias: Tipologia[];
}

export function FloorPlanExplorer({ empreendimentoNome, tipologias }: FloorPlanExplorerProps) {
  const [activeTipologiaIdx, setActiveTipologiaIdx] = useState(0);
  const [activeNivelIdx, setActiveNivelIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const tipologia = tipologias[activeTipologiaIdx];
  const nivel = tipologia.niveis[activeNivelIdx] ?? tipologia.niveis[0];

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomOpen]);

  return (
    <div className={styles.explorer}>
      {/* Abas de Tipologia */}
      <div className={styles.tabs} role="tablist" aria-label="Selecionar tipologia de planta">
        {tipologias.map((item, idx) => {
          const active = idx === activeTipologiaIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.tab} ${active ? styles.tabActive : ''}`}
              onClick={() => {
                setActiveTipologiaIdx(idx);
                setActiveNivelIdx(0);
              }}
            >
              <span className={styles.tabTitle}>{item.titulo}</span>
              <span className={styles.tabMeta}>{item.pavimento}</span>
            </button>
          );
        })}
      </div>

      {/* Painel Principal */}
      <div className={styles.panel} role="tabpanel">
        <div className={styles.planColumn}>
          {tipologia.niveis.length > 1 && (
            <div className={styles.levelSwitcher} role="tablist" aria-label="Selecionar pavimento da cobertura">
              {tipologia.niveis.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeNivelIdx}
                  className={`${styles.levelBtn} ${idx === activeNivelIdx ? styles.levelBtnActive : ''}`}
                  onClick={() => setActiveNivelIdx(idx)}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          )}

          <div className={styles.canvasCard}>
            <div className={styles.canvasHeader}>
              <div>
                <p className={styles.canvasTitle}>{nivel.label}</p>
                {nivel.sublabel && <p className={styles.canvasSub}>{nivel.sublabel}</p>}
              </div>
              <button
                type="button"
                className={styles.zoomTrigger}
                onClick={() => setZoomOpen(true)}
                aria-label="Ampliar planta em tela cheia"
              >
                <Maximize2 size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>Ampliar planta</span>
              </button>
            </div>

            <button
              type="button"
              className={styles.planImageButton}
              onClick={() => setZoomOpen(true)}
              aria-label={`Ampliar ${nivel.label}`}
            >
              <img
                src={nivel.imagem}
                alt={nivel.alt}
                className={styles.planImage}
              />
            </button>
          </div>
        </div>

        <div className={styles.infoColumn}>
          <div className={styles.infoHeader}>
            <span className={styles.pavimentoTag}>{tipologia.pavimento}</span>
            <h3 className={styles.tipologiaTitle}>{tipologia.titulo}</h3>
            <p className={`${styles.metragem} tabular-nums`}>{tipologia.metragem}</p>
            <p className={styles.resumo}>{tipologia.resumo}</p>
          </div>

          <div className={styles.block}>
            <h4 className={styles.blockHeading}>Destaques da planta</h4>
            <ul className={styles.highlights}>
              {tipologia.destaques.map((destaque) => (
                <li key={destaque} className={styles.highlightItem}>
                  <Check size={15} strokeWidth={2} className={styles.checkIcon} aria-hidden="true" />
                  <span>{destaque}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.block}>
            <h4 className={styles.blockHeading}>Medidas dos ambientes ({nivel.label})</h4>
            <dl className={styles.dimensions}>
              {nivel.dimensoes.map((dim) => (
                <div key={dim.ambiente} className={styles.dimRow}>
                  <dt className={styles.dimRoom}>{dim.ambiente}</dt>
                  <dd className={`${styles.dimValue} tabular-nums`}>{dim.medida}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.ctaBox}>
            <a
              href={buildWhatsAppUrl(
                `Olá! Gostaria de consultar disponibilidade e condições para a tipologia ${tipologia.titulo} do ${empreendimentoNome}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              style={{ width: '100%' }}
            >
              <MessageCircle size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Consultar {tipologia.titulo}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Modal Fullscreen de Zoom na Planta */}
      {zoomOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${nivel.label}`}
          onClick={() => setZoomOpen(false)}
        >
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalBar}>
              <div>
                <p className={styles.modalTitle}>
                  {empreendimentoNome} — {tipologia.titulo}
                </p>
                <p className={styles.modalSub}>{nivel.label}</p>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setZoomOpen(false)}
                aria-label="Fechar visualização ampliada"
              >
                <X size={22} strokeWidth={1.8} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <img src={nivel.imagem} alt={nivel.alt} className={styles.modalImage} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
