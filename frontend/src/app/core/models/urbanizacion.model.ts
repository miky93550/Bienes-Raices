import { Desarrollador } from "../../core/models/desarrollador.model";

// Define la estructura de un objeto Urbanizacion
export interface Urbanizacion {
  id: string;
  developer_id: string;
  name: string;
  description: string;
  status: 'available' | 'sold' | 'coming_soon';
  main_image_url?: string; // El '?' indica que es opcional

  // Propiedades que vienen de withCount y with
  desarrollador?: Desarrollador;
  manzanos_count?: number;
  lotes_count?: number;
}

// Define la estructura de la respuesta paginada de Laravel
export interface PaginatedResponse<T> {
  current_page: number;
  data: T[]; // 'data' será un array del tipo que especifiquemos (ej. Urbanizacion[])
  first_page_url: string;
  last_page_url: string;
  next_page_url: string | null;
  prev_page_url: string | null;
  path: string;
  per_page: number;
  total: number;
}
