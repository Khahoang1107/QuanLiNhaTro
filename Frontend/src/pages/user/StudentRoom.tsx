import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Building2, Users, DollarSign, Calendar } from 'lucide-react';
import { mockTenants, mockRooms } from '../../lib/mockData';

export default function StudentRoom() {
  // Get logged in user's tenant ID from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const tenantId = user?.tenantId;

  const tenant = mockTenants.find(t => t.id === tenantId);
  const room = mockRooms.find(r => r.id === tenant?.roomId);

  // Find other tenants in the same room
  const roommates = mockTenants.filter(t => t.roomId === tenant?.roomId && t.id !== tenantId);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  if (!room) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 mb-2">Chưa có phòng</h3>
          <p className="text-gray-500">Bạn chưa được phân phòng</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Phòng Trọ</h1>
        <p className="text-gray-600">Thông tin phòng bạn đang thuê</p>
      </div>

      {/* Room Main Info */}
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-2xl">Phòng {room.roomNumber}</CardTitle>
              <p className="text-sm text-gray-500 mt-1">Tầng {room.floor}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Diện tích</p>
                <p className="text-gray-900 mt-1">{room.area} m²</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Giá thuê/tháng</p>
                <p className="text-gray-900 mt-1">{formatCurrency(room.price)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Sức chứa</p>
                <p className="text-gray-900 mt-1">
                  {room.currentOccupants}/{room.maxOccupants} người
                </p>
              </div>
            </div>

            {tenant?.moveInDate && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Ngày chuyển vào</p>
                  <p className="text-gray-900 mt-1">
                    {new Date(tenant.moveInDate).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>
            )}
          </div>

          {room.description && (
            <div className="mt-6 pt-6 border-t">
              <h4 className="text-sm text-gray-600 mb-2">Mô tả phòng</h4>
              <p className="text-gray-900">{room.description}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Roommates */}
      {roommates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Bạn Cùng Phòng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {roommates.map((roommate) => (
                <div key={roommate.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-lg text-blue-600">{roommate.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900">{roommate.name}</p>
                    <p className="text-sm text-gray-500">{roommate.university}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{roommate.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Room Rules */}
      <Card>
        <CardHeader>
          <CardTitle>Nội Quy Phòng</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Giữ gìn vệ sinh chung và riêng</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Không gây ồn sau 22h00</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Không được nuôi thú cưng</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Tiết kiệm điện nước</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Không tự ý sửa chữa, cải tạo phòng</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">•</span>
              <span className="text-gray-700">Báo trước khi có khách qua đêm</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-800">
            💡 Nếu có vấn đề về phòng (hỏng hóc, sự cố...), vui lòng liên hệ ngay với quản lý.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

