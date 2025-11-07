import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Building2, FileText, Receipt, AlertCircle, Clock, Sparkles } from 'lucide-react';
import { mockTenants, mockRooms, mockContracts, mockInvoices } from '../../services/dataService';

interface StudentDashboardProps {
  tenantId?: string;
}

export default function StudentDashboard() {
  // Get logged in user's tenant ID from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const tenantId = user?.tenantId;

  const tenant = mockTenants.find(t => t.id === tenantId);
  const room = mockRooms.find(r => r.id === tenant?.roomId);
  const contract = mockContracts.find(c => c.tenantId === tenantId && c.status === 'active');
  const myInvoices = mockInvoices.filter(inv => inv.tenantId === tenantId);
  const unpaidInvoices = myInvoices.filter(inv => inv.status === 'unpaid');
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const stats = [
    {
      name: 'Phòng hiện tại',
      value: room ? `Phòng ${room.roomNumber}` : 'Chưa có',
      detail: room ? `🏢 Tầng ${room.floor} - 📐 ${room.area}m²` : '',
      icon: Building2,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      emoji: '🏠'
    },
    {
      name: 'Hợp đồng',
      value: contract ? 'Đang hoạt động' : 'Không có',
      detail: contract ? `📅 Đến ${new Date(contract.endDate).toLocaleDateString('vi-VN')}` : '',
      icon: FileText,
      gradient: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      emoji: '📄'
    },
    {
      name: 'Hoá đơn chưa thanh toán',
      value: unpaidInvoices.length,
      detail: unpaidInvoices.length > 0 
        ? `💰 Tổng ${formatCurrency(unpaidInvoices.reduce((s, i) => s + i.total, 0))}`
        : 'Không có',
      icon: Receipt,
      gradient: unpaidInvoices.length > 0 ? 'from-red-500 to-red-600' : 'from-gray-400 to-gray-500',
      bgGradient: unpaidInvoices.length > 0 ? 'from-red-50 to-red-100' : 'from-gray-50 to-gray-100',
      emoji: unpaidInvoices.length > 0 ? '⚠️' : '✅'
    },
  ];

  const recentInvoices = myInvoices.slice(0, 3);

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-green-100 text-green-700',
      unpaid: 'bg-yellow-100 text-yellow-700',
      overdue: 'bg-red-100 text-red-700'
    };
    const labels = {
      paid: '✅ Đã thanh toán',
      unpaid: '⏳ Chưa thanh toán',
      overdue: '❌ Quá hạn'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6" />
            <span className="text-purple-100">
              {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          <h1 className="text-3xl mb-2">Xin chào, {tenant?.name}! 👋</h1>
          <p className="text-purple-100 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Chúc bạn một ngày tốt lành
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mb-24" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`h-2 bg-gradient-to-r ${stat.gradient}`} />
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.bgGradient} rounded-xl flex items-center justify-center text-2xl transform transition-transform hover:scale-110`}>
                    {stat.emoji}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">{stat.name}</p>
                  <p className="text-2xl mb-1 bg-gradient-to-br from-gray-900 to-gray-700 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.detail}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Unpaid Invoices Alert */}
      {unpaidInvoices.length > 0 && (
        <Card className="border-2 border-red-200 bg-gradient-to-br from-red-50 to-orange-50 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-red-900 mb-2 flex items-center gap-2">
                  <span className="text-xl">⚠️</span>
                  Bạn có {unpaidInvoices.length} hoá đơn chưa thanh toán
                </h3>
                <p className="text-sm text-red-700">
                  Vui lòng thanh toán trước hạn để tránh phát sinh phí phạt.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Room Info */}
      {room && (
        <Card className="border-0 shadow-lg">
          <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <CardTitle>Thông Tin Phòng</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">🏠 Số phòng</p>
                <p className="text-xl text-gray-900">Phòng {room.roomNumber}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">🏢 Tầng</p>
                <p className="text-xl text-gray-900">Tầng {room.floor}</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">📐 Diện tích</p>
                <p className="text-xl text-gray-900">{room.area} m²</p>
              </div>
              <div className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">💰 Giá thuê</p>
                <p className="text-xl text-gray-900">{formatCurrency(room.price)}</p>
              </div>
            </div>
            {room.description && (
              <div className="mt-4 p-4 bg-gradient-to-br from-gray-50 to-white rounded-lg border">
                <p className="text-sm text-gray-600 mb-1">💬 Mô tả</p>
                <p className="text-sm text-gray-900">{room.description}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recent Invoices */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <Receipt className="w-5 h-5 text-white" />
            </div>
            <CardTitle>Hoá Đơn Gần Đây</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {recentInvoices.length === 0 ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Receipt className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">Chưa có hoá đơn nào</p>
            </div>
          ) : (
            <div className="divide-y">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600">📄</span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">Tháng {invoice.month}</p>
                      <p className="text-xs text-gray-500">
                        📅 Hạn: {new Date(invoice.dueDate).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-900 mb-1">{formatCurrency(invoice.total)}</p>
                    {getStatusBadge(invoice.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
