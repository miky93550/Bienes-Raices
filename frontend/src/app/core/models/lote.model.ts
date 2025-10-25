import { Manzano } from '../models/manzano.model';
import { Urbanizacion } from '../models/urbanizacion.model';

// Opcional: Si vas a mostrar datos del cliente/propietario
// import { Cliente } from '../../core/models/cliente.model';

export interface Lote {
  id: string;
  urbanization_id: string;
  block_id: string;
  owner_client_id?: string | null;
  lot_number: string;
  area_m2: number;
  price_base: number;
  price: number;
  status: 'available' | 'reserved' | 'sold' | 'cancelled';
  geom?: any;

  // Relaciones que podrías cargar desde el backend
  manzano?: Manzano;
  urbanizacion?: Urbanizacion;
  // propietario?: Cliente;
}
