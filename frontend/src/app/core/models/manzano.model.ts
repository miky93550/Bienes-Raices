import { Urbanizacion } from './urbanizacion.model';

export interface Manzano {
  id: string;
  urbanization_id: string;
  code: string;
  geom?: any; // o una interfaz más específica para GeoJSON si la tienes
  lot_count_cache?: number;

  // Relaciones cargadas (opcionales)
  urbanizacion?: Urbanizacion;
}
