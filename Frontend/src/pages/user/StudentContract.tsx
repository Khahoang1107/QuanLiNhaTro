import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { FileText, Calendar, DollarSign, AlertCircle } from 'lucide-react';
import { mockContracts, mockRooms } from '../../lib/mockData';

export default function StudentContract() {
  // Get logged in user's tenant ID from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const tenantId = user?.tenantId;

  const contract = mockContracts.find(c => c.tenantId === tenantId && c.status === 'active');
  const room = mockRooms.find(r => r.id === contract?.roomId);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  if (!contract) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">Chưa có hợp đồng</h3>
          <p className="text-gray-500">Bạn chưa có hợp đồng nào đang hoạt động</p>
        </CardContent>
      </Card>
    );
  }

  // Calculate days until contract expires
  const endDate = new Date(contract.endDate);
  const today = new Date();
  const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isExpiringSoon = daysLeft <= 90 && daysLeft > 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Hợp Đồng</h1>
        <p className="text-gray-600">Thông tin hợp đồng thuê trọ của bạn</p>
      </div>

      {/* Expiring Soon Alert */}
      {isExpiringSoon && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <h3 className="text-orange-900 mb-1">Hợp đồng sắp hết hạn</h3>
                <p className="text-sm text-orange-700">
                  Hợp đồng của bạn sẽ hết hạn sau {daysLeft} ngày. Vui lòng liên hệ quản lý để gia hạn.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Contract Main Info */}
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Hợp Đồng Thuê Phòng</CardTitle>
              <p className="text-sm text-gray-500 mt-1">
                Phòng {room?.roomNumber}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Ngày bắt đầu</p>
                <p className="text-gray-900 mt-1">
                  {new Date(contract.startDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Ngày kết thúc</p>
                <p className="text-gray-900 mt-1">
                  {new Date(contract.endDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tiền cọc</p>
                <p className="text-gray-900 mt-1">{formatCurrency(contract.deposit)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tiền thuê/tháng</p>
                <p className="text-gray-900 mt-1">{formatCurrency(contract.monthlyRent)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Ngày ký</p>
                <p className="text-gray-900 mt-1">
                  {new Date(contract.signedDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Trạng thái</p>
                <p className="text-gray-900 mt-1">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
                    Đang hoạt động
                  </span>
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contract Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Điều Khoản Hợp Đồng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            <pre className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
              {contract.terms}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* Contract Duration */}
      <Card>
        <CardHeader>
          <CardTitle>Thời Hạn Hợp Đồng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tổng thời gian:</span>
              <span className="text-gray-900">
                {Math.ceil((endDate.getTime() - new Date(contract.startDate).getTime()) / (1000 * 60 * 60 * 24))} ngày
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Thời gian còn lại:</span>
              <span className={daysLeft <= 90 ? 'text-orange-600' : 'text-gray-900'}>
                {daysLeft > 0 ? `${daysLeft} ngày` : 'Đã hết hạn'}
              </span>
            </div>
            {daysLeft > 0 && (
              <div className="mt-4">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${daysLeft <= 90 ? 'bg-orange-500' : 'bg-blue-500'}`}
                    style={{ 
                      width: `${Math.min(100, (daysLeft / 365) * 100)}%` 
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info Notice */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-800">
            💡 Nếu có thắc mắc về hợp đồng hoặc muốn gia hạn, vui lòng liên hệ với quản lý nhà trọ.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

