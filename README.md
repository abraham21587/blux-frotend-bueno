# BLUX Frontend v2

Frontend de la plataforma BLUX, construido con **Next.js 14 + TypeScript**.  
Conecta con el backend en NestJS (`blux2.0bueno-nest`).

## Estructura del proyecto

```
src/
├── app/                  # Páginas (Next.js App Router)
│   ├── page.tsx          # Login / Registro / Recuperación
│   ├── home/page.tsx     # Página principal
│   ├── movies/page.tsx   # Películas y Series
│   ├── live/page.tsx     # En Vivo
│   ├── mylist/page.tsx   # Mi Lista
│   └── admin/page.tsx    # Panel de administración
│
├── components/           # Componentes reutilizables
│   ├── Navbar.tsx        # Barra de navegación
│   ├── ContentCard.tsx   # Tarjeta de contenido
│   └── ContentModal.tsx  # Modal de detalle
│
├── lib/
│   └── api.ts            # ← TODA la comunicación con el backend aquí
│
├── styles/               # CSS separado por página
│   ├── globals.css       # Reset, variables, estilos compartidos
│   ├── login.css         # Solo para page.tsx
│   ├── home.css          # Solo para home/page.tsx
│   ├── admin.css         # Solo para admin/page.tsx
│   └── mylist.css        # Solo para mylist/page.tsx
│
└── types/
    └── index.ts          # Interfaces TypeScript + constantes
```

## Cómo correr el proyecto

1. Instalar dependencias:
```bash
npm install
```

2. Crear el archivo de entorno:
```bash
cp .env.example .env.local
```

3. Asegúrate de que el backend esté corriendo en `http://localhost:8080`

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La app queda disponible en `http://localhost:3000`

## Variables de entorno

| Variable               | Descripción              | Valor por defecto        |
|------------------------|--------------------------|--------------------------|
| `NEXT_PUBLIC_API_URL`  | URL del backend NestJS   | `http://localhost:8080`  |

## Endpoints del backend que usa este frontend

| Método | Ruta                              | Uso                       |
|--------|-----------------------------------|---------------------------|
| POST   | `/v1/auth/login`                  | Iniciar sesión            |
| POST   | `/v1/auth/registrar`              | Crear cuenta              |
| POST   | `/v1/auth/recuperar/solicitar`    | Enviar código de recuperación |
| POST   | `/v1/auth/recuperar/cambiar`      | Cambiar contraseña        |
| GET    | `/v1/flux/home`                   | Contenido de la home      |
| GET    | `/v1/flux/catalogo`               | Catálogo completo         |
| GET    | `/v1/flux/en-vivo`                | Contenido en vivo         |
| GET    | `/v1/flux/buscar?query=`          | Búsqueda                  |
| GET    | `/v1/favoritos/mis-favoritos`     | Mis favoritos             |
| POST   | `/v1/favoritos/agregar`           | Agregar favorito          |
| DELETE | `/v1/favoritos/eliminar`          | Quitar favorito           |
| GET    | `/v1/perfiles/listar?correo=`     | Listar perfiles           |
| POST   | `/v1/perfiles/guardar-lote`       | Crear perfiles iniciales  |
| PUT    | `/v1/perfiles/actualizar/:id`     | Editar perfil             |
| DELETE | `/v1/perfiles/:id`                | Eliminar perfil           |
