'use client';
// Componente: Barra de navegación
// Estilos: definidos en src/styles/globals.css (compartido)
// TODO Paso 3: implementar completo

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  return (
    <nav className="navbar">
      <span className="navbar-logo">BLUX</span>
    </nav>
  );
}
