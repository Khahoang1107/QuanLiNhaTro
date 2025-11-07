import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Building2, Search, MapPin, Maximize, Users, DollarSign } from 'lucide-react';
import { mockRooms } from '../../services/dataService';

export default function PublicRooms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFloor, setFilterFloor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('price-asc');

  // Only show empty rooms for public
  const availableRooms = mockRooms.filter(room => room.status === 'empty');

  const filteredRooms = availableRooms
    .filter(room => {
      const matchesSearch = room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           room.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFloor = filterFloor === 'all' || room.floor.toString() === filterFloor;
      return matchesSearch && matchesFloor;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'area-asc':
          return a.area - b.area;
        case 'area-desc':
          return b.area - a.area;
        default:
          return 0;
      }
    });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const uniqueFloors = Array.from(new Set(availableRooms.map(r => r.floor))).sort();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              {/* Beautiful Logo */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur opacity-50" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Quản lí nhà trọ
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="outline" className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300">
                  🏠 Trang Chủ
                </Button>
              </Link>
              <Link to="/login">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  🔐 Đăng Nhập
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-gray-900 mb-2">Phòng Trống</h1>
          <p className="text-gray-600">
            Hiện có {filteredRooms.length} phòng trống đang chờ bạn
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Tìm kiếm phòng..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={filterFloor} onValueChange={setFilterFloor}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn tầng" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả tầng</SelectItem>
                  {uniqueFloors.map(floor => (
                    <SelectItem key={floor} value={floor.toString()}>
                      Tầng {floor}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sắp xếp" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-asc">Giá: Thấp đến Cao</SelectItem>
                  <SelectItem value="price-desc">Giá: Cao đến Thấp</SelectItem>
                  <SelectItem value="area-asc">Diện tích: Nhỏ đến Lớn</SelectItem>
                  <SelectItem value="area-desc">Diện tích: Lớn đến Nhỏ</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">Không tìm thấy phòng nào</h3>
              <p className="text-gray-500">Thử thay đổi bộ lọc của bạn</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => {
              const roomEmojis = ['🏠', '🏘️', '🏡', '🏢', '🏬'];
              const randomEmoji = roomEmojis[parseInt(room.id) % roomEmojis.length];
              
              return (
                <Card key={room.id} className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                  <div className="h-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400" />
                  <div className="relative h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="relative z-10 text-7xl transform group-hover:scale-110 transition-transform duration-300">
                      {randomEmoji}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm text-blue-600">🟢 Trống</span>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mt-16" />
                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mb-12" />
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="text-2xl text-gray-900 mb-1 flex items-center gap-2">
                        🏠 Phòng {room.roomNumber}
                      </h3>
                      <p className="text-sm text-gray-500">🏢 Tầng {room.floor}</p>
                    </div>

                    <div className="space-y-3 mb-5">
                      <div className="flex items-center justify-between p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                        <div className="flex items-center gap-2 text-gray-700">
                          <span>📐</span>
                          <span className="text-sm">Diện tích</span>
                        </div>
                        <span className="text-gray-900">{room.area} m²</span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                        <div className="flex items-center gap-2 text-gray-700">
                          <span>👥</span>
                          <span className="text-sm">Sức chứa</span>
                        </div>
                        <span className="text-gray-900">{room.maxOccupants} người</span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                        <div className="flex items-center gap-2 text-gray-700">
                          <span>💰</span>
                          <span className="text-sm">Giá thuê</span>
                        </div>
                        <span className="text-lg text-green-600">{formatCurrency(room.price)}</span>
                      </div>
                    </div>

                    {room.description && (
                      <div className="mb-4 p-3 bg-gray-50 rounded-lg border">
                        <p className="text-sm text-gray-600 line-clamp-2">
                          💬 {room.description}
                        </p>
                      </div>
                    )}

                    <div className="pt-4 border-t">
                      <a href="#contact">
                        <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all">
                          📞 Liên Hệ Thuê Phòng
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Contact CTA */}
        <Card className="mt-12 bg-blue-50 border-blue-200">
          <CardContent id="contact" className="p-8 text-center">
            <h3 className="text-2xl text-gray-900 mb-2">Bạn quan tâm đến phòng nào?</h3>
            <p className="text-gray-600 mb-6">
              Liên hệ với chúng tôi để được tư vấn chi tiết và đặt phòng
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gray-600" />
                <span className="text-gray-900">123 Đường ABC, Q.1, TP.HCM</span>
              </div>
              <div className="text-gray-300 hidden sm:block">|</div>
              <a href="tel:0901234567" className="text-blue-600 hover:underline">
                📞 0901 234 567
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-slate-900 to-gray-900 text-white py-8 mt-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            {/* Beautiful Logo */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur opacity-75 animate-pulse" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-xl">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-xl">Quản lí nhà trọ</span>
          </div>
          <p className="text-gray-400">
            © 2025 Quản lí nhà trọ. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </footer>
    </div>
  );
}
