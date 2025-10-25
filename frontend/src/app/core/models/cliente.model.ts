export interface Cliente {
  id: string;
  name: string;
  document_type?: string | null;
  document_number?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  notes?: string | null;
}
