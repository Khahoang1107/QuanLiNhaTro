import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Plus, Edit, Trash2, Search, FileText, Calendar, DollarSign } from 'lucide-react';
import { mockContracts, mockTenants, mockRooms, type Contract } from '../../lib/mockData';

export default function ContractManagement() {
  const [contracts, setContracts] = useState<Contract[]>(mockContracts);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredContracts = contracts.filter(contract => {
    const tenant = mockTenants.find(t => t.id === contract.tenantId);
    const room = mockRooms.find(r => r.id === contract.roomId);
    const matchesSearch = tenant?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room?.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || contract.status === filterStatus;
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
      active: 'bg-green-100 text-green-700',
      expired: 'bg-gray-100 text-gray-700',
      terminated: 'bg-red-100 text-red-700'
    };
    const labels = {
      active: 'Đang hoạt động',
      expired: 'Đã hết hạn',
      terminated: 'Đã hủy'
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

  const handleAddContract = () => {
    setEditingContract({
      id: Date.now().toString(),
      tenantId: '',
      roomId: '',
      startDate: '',
      endDate: '',
      deposit: 0,
      monthlyRent: 0,
      terms: 'Thanh toán trước ngày 5 hàng tháng.\nKhông được nuôi thú cưng.\nGiữ gìn vệ sinh chung.',
      status: 'active',
      signedDate: new Date().toISOString().split('T')[0]
    });
    setIsDialogOpen(true);
  };

  const handleEditContract = (contract: Contract) => {
    setEditingContract({ ...contract });
    setIsDialogOpen(true);
  };

  const handleSaveContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContract) return;

    const existingIndex = contracts.findIndex(c => c.id === editingContract.id);
    if (existingIndex >= 0) {
      const updated = [...contracts];
      updated[existingIndex] = editingContract;
      setContracts(updated);
    } else {
      setContracts([...contracts, editingContract]);
    }
    
    setIsDialogOpen(false);
    setEditingContract(null);
  };

  const handleDeleteContract = (contractId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa hợp đồng này?')) {
      setContracts(contracts.filter(c => c.id !== contractId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Quản Lý Hợp Đồng</h1>
          <p className="text-gray-600">Quản lý hợp đồng thuê trọ</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddContract}>
              <Plus className="w-4 h-4 mr-2" />
              Thêm Hợp Đồng
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingContract?.tenantId ? 'Chỉnh Sửa Hợp Đồng' : 'Thêm Hợp Đồng Mới'}
              </DialogTitle>
              <DialogDescription>
                Nhập thông tin chi tiết của hợp đồng thuê trọ
              </DialogDescription>
            </DialogHeader>
            {editingContract && (
              <form onSubmit={handleSaveContract} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tenantId">Người Thuê *</Label>
                    <Select
                      value={editingContract.tenantId}
                      onValueChange={(value) => setEditingContract({ ...editingContract, tenantId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn người thuê" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTenants.map(tenant => (
                          <SelectItem key={tenant.id} value={tenant.id}>
                            {tenant.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="roomId">Phòng *</Label>
                    <Select
                      value={editingContract.roomId}
                      onValueChange={(value) => setEditingContract({ ...editingContract, roomId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn phòng" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockRooms.map(room => (
                          <SelectItem key={room.id} value={room.id}>
                            Phòng {room.roomNumber}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Ngày Bắt Đầu *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={editingContract.startDate}
                      onChange={(e) => setEditingContract({ ...editingContract, startDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">Ngày Kết Thúc *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={editingContract.endDate}
                      onChange={(e) => setEditingContract({ ...editingContract, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deposit">Tiền Cọc (VNĐ) *</Label>
                    <Input
                      id="deposit"
                      type="number"
                      value={editingContract.deposit}
                      onChange={(e) => setEditingContract({ ...editingContract, deposit: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monthlyRent">Tiền Thuê/Tháng (VNĐ) *</Label>
                    <Input
                      id="monthlyRent"
                      type="number"
                      value={editingContract.monthlyRent}
                      onChange={(e) => setEditingContract({ ...editingContract, monthlyRent: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="signedDate">Ngày Ký *</Label>
                    <Input
                      id="signedDate"
                      type="date"
                      value={editingContract.signedDate}
                      onChange={(e) => setEditingContract({ ...editingContract, signedDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Trạng Thái *</Label>
                    <Select
                      value={editingContract.status}
                      onValueChange={(value) => setEditingContract({ ...editingContract, status: value as Contract['status'] })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Đang hoạt động</SelectItem>
                        <SelectItem value="expired">Đã hết hạn</SelectItem>
                        <SelectItem value="terminated">Đã hủy</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="terms">Điều Khoản</Label>
                  <Textarea
                    id="terms"
                    value={editingContract.terms}
                    onChange={(e) => setEditingContract({ ...editingContract, terms: e.target.value })}
                    rows={5}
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
                placeholder="Tìm kiếm theo tên người thuê hoặc số phòng..."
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
                <SelectItem value="active">Đang hoạt động</SelectItem>
                <SelectItem value="expired">Đã hết hạn</SelectItem>
                <SelectItem value="terminated">Đã hủy</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Contracts List */}
      <div className="space-y-4">
        {filteredContracts.map((contract) => (
          <Card key={contract.id}>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-gray-900">{getTenantName(contract.tenantId)}</h3>
                      <p className="text-sm text-gray-500 mt-1">Phòng {getRoomNumber(contract.roomId)}</p>
                    </div>
                    {getStatusBadge(contract.status)}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Bắt đầu</p>
                        <p className="text-gray-900">
                          {new Date(contract.startDate).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Kết thúc</p>
                        <p className="text-gray-900">
                          {new Date(contract.endDate).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Tiền cọc</p>
                        <p className="text-gray-900">{formatCurrency(contract.deposit)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-gray-600">Tiền thuê</p>
                        <p className="text-gray-900">{formatCurrency(contract.monthlyRent)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex lg:flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 lg:flex-none"
                    onClick={() => handleEditContract(contract)}
                  >
                    <Edit className="w-4 h-4 lg:mr-2" />
                    <span className="hidden lg:inline">Sửa</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 lg:flex-none text-red-600 hover:text-red-700"
                    onClick={() => handleDeleteContract(contract.id)}
                  >
                    <Trash2 className="w-4 h-4 lg:mr-2" />
                    <span className="hidden lg:inline">Xóa</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredContracts.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Không tìm thấy hợp đồng nào</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
