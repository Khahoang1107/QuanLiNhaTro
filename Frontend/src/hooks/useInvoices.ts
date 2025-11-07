// Custom hook for invoices data
import { useState, useEffect } from 'react';
import type { Invoice, InvoiceStatus } from '../models';
import { invoiceService } from '../services';

export const useInvoices = (tenantId?: string, status?: InvoiceStatus) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        let data: Invoice[];

        if (tenantId) {
          data = await invoiceService.getInvoicesByTenantId(tenantId);
        } else if (status) {
          data = await invoiceService.getInvoicesByStatus(status);
        } else {
          data = await invoiceService.getInvoices();
        }

        setInvoices(data);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, [tenantId, status]);

  return { invoices, loading, error };
};
