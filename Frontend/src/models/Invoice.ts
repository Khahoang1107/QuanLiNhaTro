// Model: Invoice
export interface Invoice {
  id: string;
  contractId: string;
  tenantId: string;
  roomId: string;
  month: string; // YYYY-MM
  roomPrice: number;
  electricityUsage: number; // kWh
  electricityPrice: number;
  waterUsage: number; // m3
  waterPrice: number;
  services: InvoiceService[];
  total: number;
  status: 'paid' | 'unpaid' | 'overdue';
  dueDate: string;
  paidDate?: string;
}

export interface InvoiceService {
  name: string;
  price: number;
}

export type InvoiceStatus = 'paid' | 'unpaid' | 'overdue';
