'use client';
// Componente: Tarjeta de contenido
// Estilos: definidos en src/styles/globals.css
// TODO Paso 3: implementar completo

import type { Contenido } from '@/types';

interface ContentCardProps {
  item: Contenido;
  esFav: boolean;
  onCardClick: (item: Contenido) => void;
  onToggleFav: (id: string) => void;
}

export default function ContentCard({ item, esFav, onCardClick, onToggleFav }: ContentCardProps) {
  return (
    <div className="content-card" onClick={() => onCardClick(item)}>
      <img src={item.imagen} alt={item.titulo} />
    </div>
  );
}
