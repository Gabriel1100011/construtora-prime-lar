'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import type { GaleriaItem } from '@/types/empreendimento';
import styles from './ProjectGallery.module.css';

interface ProjectGalleryProps {
  items: GaleriaItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const categories = ['Todos', ...Array.from(new Set(items.map((item) => item.categoria)))];
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'Todos'
      ? items
      : items.filter((item) => item.categoria === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.filterBar} role="tablist" aria-label="Filtrar galeria por ambiente">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.filterBtn} ${active ? styles.filterBtnActive : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIdx(null);
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className={styles.grid}>
        {visibleItems.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            className={`${styles.tile} ${idx === 0 && activeCategory === 'Todos' ? styles.tileFeatured : ''}`}
            onClick={() => setLightboxIdx(idx)}
            aria-label={`Ampliar imagem: ${item.titulo}`}
          >
            <img src={item.src} alt={item.alt} className={styles.image} loading="lazy" />
            <div className={styles.overlay}>
              <div className={styles.captionGroup}>
                <span className={styles.captionCat}>{item.categoria}</span>
                <span className={styles.captionTitle}>{item.titulo}</span>
              </div>
              <span className={styles.expandIcon} aria-hidden="true">
                <Expand size={16} strokeWidth={1.8} />
              </span>
            </div>
          </button>
        ))}
      </div>

      {currentItem && lightboxIdx !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria ampliada: ${currentItem.titulo}`}
          onClick={closeLightbox}
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxTop}>
              <div>
                <p className={styles.lbCat}>{currentItem.categoria}</p>
                <p className={styles.lbTitle}>{currentItem.titulo}</p>
              </div>
              <div className={styles.lbControls}>
                <span className={`${styles.lbCounter} tabular-nums`}>
                  {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  className={styles.lbIconBtn}
                  onClick={closeLightbox}
                  aria-label="Fechar galeria"
                >
                  <X size={20} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div className={styles.lightboxStage}>
              <button
                type="button"
                className={`${styles.navBtn} ${styles.navPrev}`}
                onClick={showPrev}
                aria-label="Imagem anterior"
              >
                <ChevronLeft size={24} strokeWidth={1.8} />
              </button>

              <img
                src={currentItem.src}
                alt={currentItem.alt}
                className={styles.lightboxImage}
              />

              <button
                type="button"
                className={`${styles.navBtn} ${styles.navNext}`}
                onClick={showNext}
                aria-label="Próxima imagem"
              >
                <ChevronRight size={24} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
