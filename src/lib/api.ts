/**
 * api.ts
 * Capa de acceso al backend. Todas las páginas importan desde aquí.
 * Si el backend cambia de URL, solo cambias NEXT_PUBLIC_API_URL en .env.local
 */

import type {
  Contenido,
  Favorito,
  HomeResponse,
  LoginResponse,
  Perfil,
} from '@/types';

export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// ─── Helper interno ────────────────────────────────────────────────────────

async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<{ data: T; ok: boolean; status: number; error?: string }> {
  try {
    const res = await fetch(`${API}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    const data = await res.json();
    if (!res.ok) {
      return { data: data as T, ok: false, status: res.status, error: data?.message || data?.error || 'Error del servidor' };
    }
    return { data: data as T, ok: true, status: res.status };
  } catch {
    return { data: null as T, ok: false, status: 0, error: 'Error de conexión con el servidor' };
  }
}

// ─── AUTH ──────────────────────────────────────────────────────────────────

export const authApi = {
  login: (correo: string, password: string) =>
    request<LoginResponse>('/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ correo, password }),
    }),

  registrar: (correo: string, password: string, telefono?: string) =>
    request<{ mensaje: string }>('/v1/auth/registrar', {
      method: 'POST',
      body: JSON.stringify({ correo, password, telefono }),
    }),

  solicitarCodigo: (correo: string) =>
    request<{ mensaje: string }>('/v1/auth/recuperar/solicitar', {
      method: 'POST',
      body: JSON.stringify({ correo }),
    }),

  cambiarPassword: (correo: string, codigo: string, newPassword: string) =>
    request<{ mensaje: string }>('/v1/auth/recuperar/cambiar', {
      method: 'POST',
      body: JSON.stringify({ correo, codigo, newPassword }),
    }),
};

// ─── CONTENIDO ─────────────────────────────────────────────────────────────

export const contenidoApi = {
  getHome: () =>
    request<HomeResponse>('/v1/flux/home'),

  getCatalogo: (tipo?: string, seccion?: string) => {
    const params = new URLSearchParams();
    if (tipo)    params.set('tipo', tipo);
    if (seccion) params.set('seccion', seccion);
    const query = params.toString() ? `?${params.toString()}` : '';
    return request<Contenido[]>(`/v1/flux/catalogo${query}`);
  },

  getEnVivo: () =>
    request<Contenido[]>('/v1/flux/en-vivo'),

  buscar: (query: string) =>
    request<Contenido[]>(`/v1/flux/buscar?query=${encodeURIComponent(query)}`),

  agregar: (correoAdmin: string, payload: Partial<Contenido>) =>
    request<Contenido>(`/v1/flux/admin/agregar?correoAdmin=${correoAdmin}`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  editar: (id: string, correoAdmin: string, payload: Partial<Contenido>) =>
    request<Contenido>(`/v1/flux/admin/editar/${id}?correoAdmin=${correoAdmin}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  eliminar: (id: string, correoAdmin: string) =>
    request<{ mensaje: string }>(`/v1/flux/admin/eliminar/${id}?correoAdmin=${correoAdmin}`, {
      method: 'DELETE',
    }),
};

// ─── PERFILES ──────────────────────────────────────────────────────────────

export const perfilApi = {
  listar: (correo: string) =>
    request<Perfil[]>(`/v1/perfiles/listar?correo=${encodeURIComponent(correo)}`),

  crear: (nombre: string, avatarUrl: string, usuarioCorreo: string, esMenor?: boolean, pin?: string) =>
    request<Perfil>('/v1/perfiles/crear', {
      method: 'POST',
      body: JSON.stringify({ nombre, avatarUrl, usuarioCorreo, esMenor, pin }),
    }),

  crearLote: (perfiles: { nombre: string; avatarUrl: string; usuarioCorreo: string }[]) =>
    request<Perfil[]>('/v1/perfiles/guardar-lote', {
      method: 'POST',
      body: JSON.stringify(perfiles),
    }),

  // ✅ Bug corregido: el backend espera /actualizar/:id (con id en la URL)
  actualizar: (id: string, cambios: { nombre?: string; avatarUrl?: string; pin?: string }) =>
    request<Perfil>(`/v1/perfiles/actualizar/${id}`, {
      method: 'PUT',
      body: JSON.stringify(cambios),
    }),

  eliminar: (id: string) =>
    request<{ mensaje: string }>(`/v1/perfiles/${id}`, {
      method: 'DELETE',
    }),
};

// ─── FAVORITOS ─────────────────────────────────────────────────────────────

export const favoritosApi = {
  getMisFavoritos: (correo: string) =>
    request<Favorito[]>(`/v1/favoritos/mis-favoritos?correo=${encodeURIComponent(correo)}`),

  agregar: (correo: string, contenidoId: string) =>
    request<{ mensaje: string }>('/v1/favoritos/agregar', {
      method: 'POST',
      body: JSON.stringify({ correo, contenidoId }),
    }),

  eliminar: (correo: string, contenidoId: string) =>
    request<{ mensaje: string }>('/v1/favoritos/eliminar', {
      method: 'DELETE',
      body: JSON.stringify({ correo, contenidoId }),
    }),
};
