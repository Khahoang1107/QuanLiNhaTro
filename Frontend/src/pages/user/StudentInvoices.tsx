import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Receipt, Eye, Calendar, DollarSign } from 'lucide-react';
import { mockInvoices, mockRooms, type Invoice } from '../../lib/mockData';

export default function StudentInvoices() {
  // Get logged in user's tenant ID from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const tenantId = user?.tenantId;

  const myInvoices = mockInvoices.filter(inv => inv.tenantId === tenantId);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredInvoices = myInvoices.filter(invoice => {
    if (filterStatus === 'all') return true;
    return invoice.status === filterStatus;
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

  const getRoomNumber = (roomId: string) => {
    const room = mockRooms.find(r => r.id === roomId);
    return room?.roomNumber || 'N/A';
  };

  const handleViewDetail = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDetailOpen(true);
  };

  const unpaidTotal = myInvoices
    .filter(inv => inv.status === 'unpaid')
    .reduce((sum, inv) => sum + inv.total, 0);

  const paidTotal = myInvoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);

  if (myInvoices.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">Chưa có hoá đơn</h3>
          <p className="text-gray-500">Bạn chưa có hoá đơn nào</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Hoá Đơn</h1>
        <p className="text-gray-600">Quản lý và theo dõi hoá đơn của bạn</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tổng hoá đơn</p>
                <p className="text-2xl text-gray-900">{myInvoices.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Receipt className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Chưa thanh toán</p>
                <p className="text-2xl text-yellow-600">{formatCurrency(unpaidTotal)}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Đã thanh toán</p>
                <p className="text-2xl text-green-600">{formatCurrency(paidTotal)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <Card>
        <CardContent className="p-4">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Lọc theo trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="paid">Đã thanh toán</SelectItem>
              <SelectItem value="unpaid">Chưa thanh toán</SelectItem>
              <SelectItem value="overdue">Quá hạn</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Invoices List */}
      <div className="space-y-4">
        {filteredInvoices.map((invoice) => (
          <Card key={invoice.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900">Tháng {invoice.month}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Phòng {getRoomNumber(invoice.roomId)}
                      </p>
                    </div>
                    {getStatusBadge(invoice.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Hạn thanh toán</p>
                        <p className="text-gray-900">
                          {new Date(invoice.dueDate).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </div>
                    {invoice.paidDate && (
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-600">Ngày thanh toán</p>
                          <p className="text-gray-900">
                            {new Date(invoice.paidDate).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Tổng tiền</p>
                        <p className="text-gray-900">{formatCurrency(invoice.total)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => handleViewDetail(invoice)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Xem Chi Tiết
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredInvoices.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Không có hoá đơn nào</p>
          </CardContent>
        </Card>
      )}

      {/* Invoice Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi Tiết Hoá Đơn</DialogTitle>
          </DialogHeader>
          {selectedInvoice && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b">
                <div>
                  <h3 className="text-gray-900">Hoá Đơn Tháng {selectedInvoice.month}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Phòng {getRoomNumber(selectedInvoice.roomId)}
                  </p>
                </div>
                {getStatusBadge(selectedInvoice.status)}
              </div>

              {/* Details */}
              <div className="space-y-3">
                <h4 className="text-sm text-gray-900 mb-3">Chi tiết chi phí</h4>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tiền phòng:</span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.roomPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Tiền điện ({selectedInvoice.electricityUsage} kWh × 3,500đ):
                  </span>
                  <span className="text-gray-900">{formatCurrency(selectedInvoice.electricityPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Tiền nước ({selectedInvoice.waterUsage} m³ × 10,000đ):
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
                  <span className="text-xl text-gray-900">{formatCurrency(selectedInvoice.total)}</span>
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

              {selectedInvoice.status === 'unpaid' && (
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    💡 Vui lòng thanh toán trước ngày {new Date(selectedInvoice.dueDate).toLocaleDateString('vi-VN')} 
                    để tránh phát sinh phí phạt. Liên hệ quản lý để biết thông tin thanh toán.
                  </p>
                </div>
              )}

              <div className="flex justify-end pt-4 border-t">
                <Button onClick={() => setIsDetailOpen(false)}>
                  Đóng
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

