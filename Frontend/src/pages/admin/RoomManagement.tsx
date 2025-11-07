import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Badge } from '../../components/ui/badge';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { mockRooms, type Room } from '../../lib/mockData';

export default function RoomManagement() {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || room.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      empty: 'bg-green-100 text-green-700 border border-green-200',
      occupied: 'bg-blue-100 text-blue-700 border border-blue-200',
      maintenance: 'bg-red-100 text-red-700 border border-red-200'
    };
    const labels = {
      empty: '🟢 Trống',
      occupied: '👥 Đã thuê',
      maintenance: '🔧 Bảo trì'
    };
    return (
      <Badge className={styles[status as keyof typeof styles]}>
        {labels[status as keyof typeof labels]}
      </Badge>
    );
  };

  const handleAddRoom = () => {
    setEditingRoom({
      id: Date.now().toString(),
      roomNumber: '',
      floor: 1,
      area: 0,
      price: 0,
      status: 'empty',
      description: '',
      images: [],
      maxOccupants: 2,
      currentOccupants: 0
    });
    setIsDialogOpen(true);
  };

  const handleEditRoom = (room: Room) => {
    setEditingRoom({ ...room });
    setIsDialogOpen(true);
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;

    const existingIndex = rooms.findIndex(r => r.id === editingRoom.id);
    if (existingIndex >= 0) {
      const updated = [...rooms];
      updated[existingIndex] = editingRoom;
      setRooms(updated);
    } else {
      setRooms([...rooms, editingRoom]);
    }
    
    setIsDialogOpen(false);
    setEditingRoom(null);
  };

  const handleDeleteRoom = (roomId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa phòng này?')) {
      setRooms(rooms.filter(r => r.id !== roomId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Quản Lý Phòng</h1>
          <p className="text-gray-600">Quản lý thông tin các phòng trọ</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddRoom}>
              <Plus className="w-4 h-4 mr-2" />
              Thêm Phòng
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingRoom?.roomNumber ? 'Chỉnh Sửa Phòng' : 'Thêm Phòng Mới'}
              </DialogTitle>
              <DialogDescription>
                Nhập thông tin chi tiết của phòng trọ
              </DialogDescription>
            </DialogHeader>
            {editingRoom && (
              <form onSubmit={handleSaveRoom} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="roomNumber">Số Phòng *</Label>
                    <Input
                      id="roomNumber"
                      value={editingRoom.roomNumber}
                      onChange={(e) => setEditingRoom({ ...editingRoom, roomNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="floor">Tầng *</Label>
                    <Input
                      id="floor"
                      type="number"
                      value={editingRoom.floor}
                      onChange={(e) => setEditingRoom({ ...editingRoom, floor: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="area">Diện Tích (m²) *</Label>
                    <Input
                      id="area"
                      type="number"
                      value={editingRoom.area}
                      onChange={(e) => setEditingRoom({ ...editingRoom, area: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Giá Thuê (VNĐ) *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={editingRoom.price}
                      onChange={(e) => setEditingRoom({ ...editingRoom, price: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="maxOccupants">Số Người Tối Đa *</Label>
                    <Input
                      id="maxOccupants"
                      type="number"
                      value={editingRoom.maxOccupants}
                      onChange={(e) => setEditingRoom({ ...editingRoom, maxOccupants: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Trạng Thái *</Label>
                    <Select
                      value={editingRoom.status}
                      onValueChange={(value) => setEditingRoom({ ...editingRoom, status: value as Room['status'] })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="empty">Trống</SelectItem>
                        <SelectItem value="occupied">Đã thuê</SelectItem>
                        <SelectItem value="maintenance">Bảo trì</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Mô Tả</Label>
                  <Textarea
                    id="description"
                    value={editingRoom.description}
                    onChange={(e) => setEditingRoom({ ...editingRoom, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Hủy
                  </Button>
                  <Button type="submit">
                    Lưu
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Tìm kiếm theo số phòng hoặc mô tả..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Lọc theo trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="empty">Trống</SelectItem>
                <SelectItem value="occupied">Đã thuê</SelectItem>
                <SelectItem value="maintenance">Bảo trì</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room) => {
          const statusConfig = {
            empty: { 
              gradient: 'from-green-400 to-green-500',
              bg: 'from-green-50 to-green-100',
              icon: '🏠',
              color: 'text-green-600'
            },
            occupied: { 
              gradient: 'from-blue-400 to-blue-500',
              bg: 'from-blue-50 to-blue-100',
              icon: '🏘️',
              color: 'text-blue-600'
            },
            maintenance: { 
              gradient: 'from-red-400 to-red-500',
              bg: 'from-red-50 to-red-100',
              icon: '🛠️',
              color: 'text-red-600'
            }
          };
          
          const config = statusConfig[room.status];
          
          return (
            <Card key={room.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className={`h-2 bg-gradient-to-r ${config.gradient}`} />
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${config.bg} rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                      {config.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl">Phòng {room.roomNumber}</CardTitle>
                      <p className="text-sm text-gray-500 mt-1">🏢 Tầng {room.floor}</p>
                    </div>
                  </div>
                  {getStatusBadge(room.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">📐</span>
                      <span className="text-sm text-gray-600">Diện tích:</span>
                    </div>
                    <span className="text-gray-900">{room.area} m²</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">💰</span>
                      <span className="text-sm text-gray-600">Giá thuê:</span>
                    </div>
                    <span className={`${config.color}`}>{formatCurrency(room.price)}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">👥</span>
                      <span className="text-sm text-gray-600">Sức chứa:</span>
                    </div>
                    <span className="text-gray-900">
                      {room.currentOccupants}/{room.maxOccupants} người
                    </span>
                  </div>
                </div>

                {room.description && (
                  <div className="p-3 bg-gradient-to-br from-gray-50 to-white rounded-lg border">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      💬 {room.description}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
                    onClick={() => handleEditRoom(room)}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Sửa
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-red-600 hover:bg-red-50 hover:border-red-300 transition-colors"
                    onClick={() => handleDeleteRoom(room.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Xóa
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredRooms.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Không tìm thấy phòng nào</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
