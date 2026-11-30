'use client';

import { useState } from 'react';
import { MapPin, Navigation, Map, Compass } from 'lucide-react';
import type { Empreendimento } from '@/types/empreendimento';
import styles from './LocationMap.module.css';

interface LocationMapProps {
  empreendimentoNome: string;
  endereco: Empreendimento['endereco'];
}

export function LocationMap({ empreendimentoNome, endereco }: LocationMapProps) {
  const [viewMode, setViewMode] = useState<'interactive' | 'aerial'>('interactive');

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(endereco.mapsQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(endereco.mapsQuery)}`;

  return (
    <div className={styles.wrapper}>
      <div className={styles.infoCol}>
        <span className="eyebrow">Localização Privilegiada</span>
        <h2 className={styles.heading}>
          {endereco.bairro}, {endereco.cidade}
        </h2>
        <div className={styles.addressBox}>
          <MapPin size={18} strokeWidth={1.8} className={styles.pinIcon} aria-hidden="true" />
          <div>
            <p className={styles.street}>{endereco.rua}</p>
            <p className={styles.city}>
              {endereco.bairro} • {endereco.cidade} – {endereco.estado}
            </p>
          </div>
        </div>

        <ul className={styles.landmarks}>
          {endereco.pontosProximos.map((ponto) => (
            <li key={ponto.nome} className={styles.landmarkItem}>
              <span className={styles.landmarkCat}>{ponto.categoria}</span>
              <h3 className={styles.landmarkName}>{ponto.nome}</h3>
              <p className={styles.landmarkDetail}>{ponto.detalhe}</p>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>Traçar Rota no Google Maps</span>
          </a>
        </div>
      </div>

      <div className={styles.mapCol}>
        {endereco.vistaAereaImagem && (
          <div className={styles.switcher} role="tablist" aria-label="Modo de visualização do mapa">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'interactive'}
              className={`${styles.switchBtn} ${viewMode === 'interactive' ? styles.switchBtnActive : ''}`}
              onClick={() => setViewMode('interactive')}
            >
              <Map size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Mapa Interativo</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'aerial'}
              className={`${styles.switchBtn} ${viewMode === 'aerial' ? styles.switchBtnActive : ''}`}
              onClick={() => setViewMode('aerial')}
            >
              <Compass size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>Vista Aérea do Book</span>
            </button>
          </div>
        )}

        <div className={styles.mapFrame}>
          {viewMode === 'interactive' || !endereco.vistaAereaImagem ? (
            <iframe
              title={`Mapa de localização do ${empreendimentoNome} — ${endereco.rua}`}
              src={embedUrl}
              className={styles.iframe}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <figure className={styles.aerialFigure}>
              <img
                src={endereco.vistaAereaImagem}
                alt={`Vista aérea ilustrada da localização do ${empreendimentoNome} na ${endereco.rua}, ${endereco.bairro}`}
                className={styles.aerialImg}
              />
              <figcaption className={styles.aerialCaption}>
                Vista aérea ilustrativa do entorno: Parque da Matinha, Av. José Cândido da Silveira e comércio do Bairro União.
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}
