import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Plus, Edit, Trash2, Zap, Droplet, Wifi, Car, Trash } from 'lucide-react';
import { mockServices, type Service } from '../../lib/mockData';

export default function ServiceManagement() {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getServiceIcon = (name: string) => {
    const icons: { [key: string]: any } = {
      'Điện': Zap,
      'Nước': Droplet,
      'Internet': Wifi,
      'Gửi xe': Car,
      'Rác': Trash
    };
    const Icon = icons[name] || Zap;
    return <Icon className="w-5 h-5" />;
  };

  const handleAddService = () => {
    setEditingService({
      id: Date.now().toString(),
      name: '',
      price: 0,
      unit: '',
      description: ''
    });
    setIsDialogOpen(true);
  };

  const handleEditService = (service: Service) => {
    setEditingService({ ...service });
    setIsDialogOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    const existingIndex = services.findIndex(s => s.id === editingService.id);
    if (existingIndex >= 0) {
      const updated = [...services];
      updated[existingIndex] = editingService;
      setServices(updated);
    } else {
      setServices([...services, editingService]);
    }
    
    setIsDialogOpen(false);
    setEditingService(null);
  };

  const handleDeleteService = (serviceId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa dịch vụ này?')) {
      setServices(services.filter(s => s.id !== serviceId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Quản Lý Dịch Vụ</h1>
          <p className="text-gray-600">Quản lý các dịch vụ và đơn giá</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddService}>
              <Plus className="w-4 h-4 mr-2" />
              Thêm Dịch Vụ
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingService?.name ? 'Chỉnh Sửa Dịch Vụ' : 'Thêm Dịch Vụ Mới'}
              </DialogTitle>
              <DialogDescription>
                Nhập thông tin dịch vụ và đơn giá
              </DialogDescription>
            </DialogHeader>
            {editingService && (
              <form onSubmit={handleSaveService} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Tên Dịch Vụ *</Label>
                  <Input
                    id="name"
                    value={editingService.name}
                    onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Đơn Giá (VNĐ) *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={editingService.price}
                      onChange={(e) => setEditingService({ ...editingService, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Đơn Vị *</Label>
                    <Input
                      id="unit"
                      value={editingService.unit}
                      onChange={(e) => setEditingService({ ...editingService, unit: e.target.value })}
                      placeholder="Ví dụ: kWh, m³, tháng"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Mô Tả</Label>
                  <Textarea
                    id="description"
                    value={editingService.description}
                    onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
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

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <Card key={service.id}>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    {getServiceIcon(service.name)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">{service.unit}</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Đơn giá</p>
                <p className="text-xl text-gray-900">{formatCurrency(service.price)}</p>
              </div>

              {service.description && (
                <p className="text-sm text-gray-600">
                  {service.description}
                </p>
              )}

              <div className="flex gap-2 pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEditService(service)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-red-600 hover:text-red-700"
                  onClick={() => handleDeleteService(service.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Xóa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle>Tổng Quan Dịch Vụ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tổng số dịch vụ:</span>
              <span className="text-gray-900">{services.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Dịch vụ cố định:</span>
              <span className="text-gray-900">
                {services.filter(s => s.unit.includes('tháng')).length}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Dịch vụ theo sử dụng:</span>
              <span className="text-gray-900">
                {services.filter(s => !s.unit.includes('tháng')).length}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
