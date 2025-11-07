import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Badge } from '../../components/ui/badge';
import { Plus, Search, Eye, CheckCircle, XCircle, Receipt as ReceiptIcon } from 'lucide-react';
import { mockInvoices, mockTenants, mockRooms, mockContracts, type Invoice } from '../../lib/mockData';

export default function InvoiceManagement() {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterMonth, setFilterMonth] = useState<string>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const uniqueMonths = Array.from(new Set(mockInvoices.map(inv => inv.month))).sort().reverse();

  const filteredInvoices = invoices.filter(invoice => {
    const tenant = mockTenants.find(t => t.id === invoice.tenantId);
    const room = mockRooms.find(r => r.id === invoice.roomId);
    const matchesSearch = tenant?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room?.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
    const matchesMonth = filterMonth === 'all' || invoice.month === filterMonth;
    return matchesSearch && matchesStatus && matchesMonth;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-700',
      unpaid: 'bg-yellow-100 text-yellow-700',
      overdue: 'bg-red-100 text-red-700'
    };
    const labels = {
      paid: 'Đã thanh toán',
      unpaid: 'Chưa thanh toán',
      overdue: 'Quá hạn'
    };
    return (
      <Badge className={styles[status as keyof typeof styles]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  const getTenantName = (tenantId: string) => {
    const tenant = mockTenants.find(t => t.id === tenantId);
    return tenant?.name || 'N/A';
  };

  const getRoomNumber = (roomId: string) => {
    const room = mockRooms.find(r => r.id === roomId);
    return room?.roomNumber || 'N/A';
  };

  const handleViewDetail = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDetailOpen(true);
  };

  const handleMarkPaid = (invoiceId: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === invoiceId 
        ? { ...inv, status: 'paid' as const, paidDate: new Date().toISOString().split('T')[0] }
        : inv
    ));
  };

  const handleMarkUnpaid = (invoiceId: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === invoiceId 
        ? { ...inv, status: 'unpaid' as const, paidDate: undefined }
        : inv
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Quản Lý Hoá Đơn</h1>
          <p className="text-gray-600">Quản lý hoá đơn và thanh toán</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Tạo Hoá Đơn Mới
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm theo tên người thuê hoặc số phòng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterMonth} onValueChange={setFilterMonth}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Lọc theo tháng" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả tháng</SelectItem>
                {uniqueMonths.map(month => (
                  <SelectItem key={month} value={month}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Lọc theo trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="paid">Đã thanh toán</SelectItem>
                <SelectItem value="unpaid">Chưa thanh toán</SelectItem>
                <SelectItem value="overdue">Quá hạn</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left text-xs text-gray-600 px-6 py-3">Tháng</th>
                  <th className="text-left text-xs text-gray-600 px-6 py-3">Người Thuê</th>
                  <th className="text-left text-xs text-gray-600 px-6 py-3">Phòng</th>
                  <th className="text-right text-xs text-gray-600 px-6 py-3">Tổng Tiền</th>
                  <th className="text-left text-xs text-gray-600 px-6 py-3">Hạn Thanh Toán</th>
                  <th className="text-center text-xs text-gray-600 px-6 py-3">Trạng Thái</th>
                  <th className="text-center text-xs text-gray-600 px-6 py-3">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{invoice.month}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {getTenantName(invoice.tenantId)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      Phòng {getRoomNumber(invoice.roomId)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right">
                      {formatCurrency(invoice.total)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {new Date(invoice.dueDate).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {getStatusBadge(invoice.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewDetail(invoice)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        {invoice.status === 'unpaid' ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-green-600 hover:text-green-700"
                            onClick={() => handleMarkPaid(invoice.id)}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-yellow-600 hover:text-yellow-700"
                            onClick={() => handleMarkUnpaid(invoice.id)}
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredInvoices.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Không tìm thấy hoá đơn nào</p>
          </CardContent>
        </Card>
      )}

      {/* Invoice Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi Tiết Hoá Đơn</DialogTitle>
            <DialogDescription>
              Xem chi tiết và cập nhật trạng thái thanh toán
            </DialogDescription>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b">
                <div>
                  <h3 className="text-gray-900">{getTenantName(selectedInvoice.tenantId)}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Phòng {getRoomNumber(selectedInvoice.roomId)} - Tháng {selectedInvoice.month}
                  </p>
                </div>
                {getStatusBadge(selectedInvoice.status)}
              </div>

              {/* Details */}
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tiền phòng:</span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.roomPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Tiền điện ({selectedInvoice.electricityUsage} kWh):
                  </span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.electricityPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Tiền nước ({selectedInvoice.waterUsage} m³):
                  </span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.waterPrice)}</span>
                </div>
                {selectedInvoice.services.map((service, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">{service.name}:</span>
                    <span className="text-gray-900">{formatCurrency(service.price)}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-3 border-t">
                  <span className="text-gray-900">Tổng cộng:</span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.total)}</span>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Hạn thanh toán:</span>
                  <span className="text-gray-900">
                    {new Date(selectedInvoice.dueDate).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                {selectedInvoice.paidDate && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Ngày thanh toán:</span>
                    <span className="text-gray-900">
                      {new Date(selectedInvoice.paidDate).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
                  Đóng
                </Button>
                {selectedInvoice.status === 'unpaid' ? (
                  <Button onClick={() => {
                    handleMarkPaid(selectedInvoice.id);
                    setIsDetailOpen(false);
                  }}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Đánh Dấu Đã Thanh Toán
                  </Button>
                ) : (
                  <Button variant="outline" onClick={() => {
                    handleMarkUnpaid(selectedInvoice.id);
                    setIsDetailOpen(false);
                  }}>
                    Đánh Dấu Chưa Thanh Toán
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
