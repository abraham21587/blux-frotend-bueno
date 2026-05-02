'use client';
// Componente: Modal de detalle de contenido
// Estilos: definidos en src/styles/globals.css
// TODO Paso 3: implementar completo

import type { Contenido } from '@/types';

interface ContentModalProps {
  item: Contenido;
  esFav: boolean;
  onClose: () => void;
  onToggleFav: () => void;
}

export default function ContentModal({ item, onClose }: ContentModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <p style={{ padding: 24 }}>{item.titulo}</p>
      </div>
    </div>
  );
}
