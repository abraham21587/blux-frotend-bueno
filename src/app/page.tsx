'use client';
// Página: Login / Registro / Recuperación
// Estilos: src/styles/login.css  ← CSS separado del JSX
// Lógica de API: src/lib/api.ts  ← authApi
// TODO Paso 4: implementar la página completa

import '@/styles/login.css';

export default function IndexPage() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: 16 }}>
      <p style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 72, letterSpacing: 8, color: '#009CF3' }}>BLUX</p>
      <p style={{ color: '#888' }}>Paso 1 completado — estructura lista ✅</p>
      <p style={{ color: '#555', fontSize: 13 }}>La página de login se implementa en el Paso 4</p>
    </div>
  );
}
