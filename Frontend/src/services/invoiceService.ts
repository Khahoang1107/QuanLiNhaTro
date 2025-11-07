// Invoice Service - Quản lý hóa đơn
import type { Invoice, InvoiceStatus } from '../models';
import { dataService } from './dataService';

class InvoiceService {
  /**
   * Lấy tất cả hóa đơn
   */
  async getInvoices(): Promise<Invoice[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return dataService.getInvoices();
  }

  /**
   * Lấy hóa đơn theo ID
   */
  async getInvoiceById(id: string): Promise<Invoice | undefined> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return dataService.getInvoiceById(id);
  }

  /**
   * Lấy hóa đơn của tenant
   */
  async getInvoicesByTenantId(tenantId: string): Promise<Invoice[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return dataService.getInvoicesByTenantId(tenantId);
  }

  /**
   * Lấy hóa đơn theo trạng thái
   */
  async getInvoicesByStatus(status: InvoiceStatus): Promise<Invoice[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const invoices = dataService.getInvoices();
    return invoices.filter(invoice => invoice.status === status);
  }

  /**
   * Lấy hóa đơn theo tháng
   */
  async getInvoicesByMonth(month: string): Promise<Invoice[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const invoices = dataService.getInvoices();
    return invoices.filter(invoice => invoice.month === month);
  }

  /**
   * Tính tổng doanh thu
   */
  async getTotalRevenue(month?: string): Promise<number> {
    const invoices = month
      ? await this.getInvoicesByMonth(month)
      : await this.getInvoices();

    return invoices
      .filter(invoice => invoice.status === 'paid')
      .reduce((sum, invoice) => sum + invoice.total, 0);
  }

  /**
   * Lấy hóa đơn chưa thanh toán
   */
  async getUnpaidInvoices(tenantId?: string): Promise<Invoice[]> {
    const unpaid = await this.getInvoicesByStatus('unpaid');
    if (tenantId) {
      return unpaid.filter(invoice => invoice.tenantId === tenantId);
    }
    return unpaid;
  }

  /**
   * Đánh dấu hóa đơn đã thanh toán
   */
  async markAsPaid(id: string): Promise<Invoice> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const invoice = dataService.getInvoiceById(id);
    if (!invoice) {
      throw new Error('Hóa đơn không tồn tại');
    }
    return {
      ...invoice,
      status: 'paid',
      paidDate: new Date().toISOString().split('T')[0]
    };
  }
}

export const invoiceService = new InvoiceService();
