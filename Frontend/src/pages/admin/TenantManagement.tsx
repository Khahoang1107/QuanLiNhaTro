import { Plus, Edit, Trash2, Search, Phone, Mail, IdCard, School, Key, Copy, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { mockTenants, mockRooms, type Tenant, createStudentAccount, addUser } from '../../lib/mockData';
import { toast } from 'sonner';

export default function TenantManagement() {
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showAccountInfo, setShowAccountInfo] = useState(false);
  const [newAccountInfo, setNewAccountInfo] = useState<{ email: string; password: string } | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      // Try modern Clipboard API first with additional permission check
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          setCopiedField(field);
          toast.success(`📋 Đã copy ${field}!`);
          setTimeout(() => setCopiedField(null), 2000);
          return;
        } catch (clipboardErr) {
          // If Clipboard API fails due to permissions, fall through to fallback
          console.log('Clipboard API failed, using fallback method');
        }
      }
      
      // Fallback for browsers that don't support Clipboard API or lack permissions
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand('copy');
        setCopiedField(field);
        toast.success(`📋 Đã copy ${field}!`);
        setTimeout(() => setCopiedField(null), 2000);
      } catch (err) {
        console.error('Fallback copy failed:', err);
        toast.error('Không thể copy. Vui lòng copy thủ công.');
      } finally {
        document.body.removeChild(textArea);
      }
    } catch (err) {
      console.error('Copy failed:', err);
      // Fallback method
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand('copy');
        setCopiedField(field);
        toast.success(`📋 Đã copy ${field}!`);
        setTimeout(() => setCopiedField(null), 2000);
      } catch (fallbackErr) {
        console.error('Fallback copy failed:', fallbackErr);
        toast.error('Không thể copy. Vui lòng copy thủ công.');
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.phone.includes(searchTerm) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.idCard.includes(searchTerm)
  );

  const getRoomNumber = (roomId?: string) => {
    if (!roomId) return 'Chưa có phòng';
    const room = mockRooms.find(r => r.id === roomId);
    return room ? `Phòng ${room.roomNumber}` : 'Chưa có phòng';
  };

  const handleAddTenant = () => {
    setEditingTenant({
      id: Date.now().toString(),
      name: '',
      email: '',
      phone: '',
      idCard: '',
      dateOfBirth: '',
      university: '',
      hometown: '',
      emergencyContact: '',
      emergencyPhone: ''
    });
    setIsDialogOpen(true);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setEditingTenant({ ...tenant });
    setIsDialogOpen(true);
  };

  const handleSaveTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTenant) return;

    const existingIndex = tenants.findIndex(t => t.id === editingTenant.id);
    if (existingIndex >= 0) {
      const updated = [...tenants];
      updated[existingIndex] = editingTenant;
      setTenants(updated);
      
      // Update account info
      const studentAccount = createStudentAccount(editingTenant);
      addUser(studentAccount);
      
      toast.success('✅ Cập nhật thông tin người thuê thành công!');
    } else {
      setTenants([...tenants, editingTenant]);
      
      // Tự động tạo tài khoản sinh viên
      const studentAccount = createStudentAccount(editingTenant);
      addUser(studentAccount);
      
      // Hiển thị thông tin tài khoản
      setNewAccountInfo({
        email: studentAccount.email,
        password: studentAccount.password
      });
      setShowAccountInfo(true);
      
      toast.success('🎉 Thêm người thuê và tạo tài khoản thành công!');
    }
    
    setIsDialogOpen(false);
    setEditingTenant(null);
  };

  const handleDeleteTenant = (tenantId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa người thuê này?')) {
      setTenants(tenants.filter(t => t.id !== tenantId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Quản Lý Người Thuê</h1>
          <p className="text-gray-600">Quản lý thông tin sinh viên thuê trọ</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddTenant}>
              <Plus className="w-4 h-4 mr-2" />
              Thêm Người Thuê
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingTenant?.name ? 'Chỉnh Sửa Người Thuê' : 'Thêm Người Thuê Mới'}
              </DialogTitle>
              <DialogDescription>
                Nhập thông tin đầy đủ của người thuê trọ
              </DialogDescription>
            </DialogHeader>
            {editingTenant && (
              <form onSubmit={handleSaveTenant} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Họ và Tên *</Label>
                    <Input
                      id="name"
                      value={editingTenant.name}
                      onChange={(e) => setEditingTenant({ ...editingTenant, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Ngày Sinh *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={editingTenant.dateOfBirth}
                      onChange={(e) => setEditingTenant({ ...editingTenant, dateOfBirth: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Số Điện Thoại *</Label>
                    <Input
                      id="phone"
                      value={editingTenant.phone}
                      onChange={(e) => setEditingTenant({ ...editingTenant, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editingTenant.email}
                      onChange={(e) => setEditingTenant({ ...editingTenant, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="idCard">CMND/CCCD *</Label>
                    <Input
                      id="idCard"
                      value={editingTenant.idCard}
                      onChange={(e) => setEditingTenant({ ...editingTenant, idCard: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="university">Trường Học (Nếu có)</Label>
                    <Input
                      id="university"
                      placeholder="Nhập tên trường nếu là sinh viên"
                      value={editingTenant.university}
                      onChange={(e) => setEditingTenant({ ...editingTenant, university: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hometown">Quê Quán *</Label>
                  <Input
                    id="hometown"
                    value={editingTenant.hometown}
                    onChange={(e) => setEditingTenant({ ...editingTenant, hometown: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="roomId">Phòng</Label>
                    <Select
                      value={editingTenant.roomId || 'none'}
                      onValueChange={(value) => setEditingTenant({ ...editingTenant, roomId: value === 'none' ? undefined : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn phòng" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Chưa có phòng</SelectItem>
                        {mockRooms
                          .filter(room => {
                            // Lọc ra phòng trống (chưa có người thuê)
                            const isOccupied = tenants.some(t => t.roomId === room.id && t.id !== editingTenant?.id);
                            return !isOccupied;
                          })
                          .map(room => (
                            <SelectItem key={room.id} value={room.id}>
                              Phòng {room.roomNumber}
                            </SelectItem>
                          ))
                        }
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="moveInDate">Ngày Chuyển Vào</Label>
                    <Input
                      id="moveInDate"
                      type="date"
                      value={editingTenant.moveInDate || ''}
                      onChange={(e) => setEditingTenant({ ...editingTenant, moveInDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="text-sm text-gray-900 mb-3">Liên Hệ Khẩn Cấp (Tùy chọn)</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Tên Người Liên Hệ</Label>
                      <Input
                        id="emergencyContact"
                        value={editingTenant.emergencyContact}
                        onChange={(e) => setEditingTenant({ ...editingTenant, emergencyContact: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Số Điện Thoại</Label>
                      <Input
                        id="emergencyPhone"
                        value={editingTenant.emergencyPhone}
                        onChange={(e) => setEditingTenant({ ...editingTenant, emergencyPhone: e.target.value })}
                      />
                    </div>
                  </div>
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

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Tìm kiếm theo tên, SĐT, email, CMND..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tenants List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTenants.map((tenant) => (
          <Card key={tenant.id}>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{tenant.name}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">
                    {getRoomNumber(tenant.roomId)}
                  </p>
                </div>
                {tenant.roomId && (
                  <Badge className="bg-blue-100 text-blue-700">Đang thuê</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">SĐT:</span>
                  <span className="text-gray-900">{tenant.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Email:</span>
                  <span className="text-gray-900 truncate">{tenant.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <IdCard className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">CMND:</span>
                  <span className="text-gray-900">{tenant.idCard}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <School className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Trường:</span>
                  <span className="text-gray-900 truncate">{tenant.university}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEditTenant(tenant)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-red-600 hover:text-red-700"
                  onClick={() => handleDeleteTenant(tenant.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Xóa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTenants.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500">Không tìm thấy người thuê nào</p>
          </CardContent>
        </Card>
      )}

      {/* Account Info Dialog */}
      <Dialog open={showAccountInfo} onOpenChange={setShowAccountInfo}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              🎉 Tài Khoản Đã Được Tạo!
            </DialogTitle>
            <DialogDescription>
              Thông tin đăng nhập cho sinh viên
            </DialogDescription>
          </DialogHeader>
          
          {newAccountInfo && (
            <div className="space-y-4">
              {/* Success message */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-green-900">Tạo tài khoản thành công!</p>
                    <p className="text-xs text-green-700">Hãy gửi thông tin này cho sinh viên</p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Mail className="w-4 h-4 text-blue-500" />
                  Email đăng nhập
                </Label>
                <div className="flex gap-2">
                  <Input 
                    value={newAccountInfo.email} 
                    readOnly 
                    className="bg-gray-50"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(newAccountInfo.email, 'Email')}
                    className="flex-shrink-0"
                  >
                    {copiedField === 'Email' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-gray-700">
                  <Key className="w-4 h-4 text-purple-500" />
                  Mật khẩu
                </Label>
                <div className="flex gap-2">
                  <Input 
                    value={newAccountInfo.password} 
                    readOnly 
                    className="bg-gray-50 font-mono"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(newAccountInfo.password, 'Mật khẩu')}
                    className="flex-shrink-0"
                  >
                    {copiedField === 'Mật khẩu' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Info note */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">💡</span>
                  </div>
                  <div className="text-sm text-amber-900 space-y-2">
                    <p><strong>Lưu ý:</strong></p>
                    <ul className="list-disc list-inside space-y-1 text-xs">
                      <li>Mật khẩu mặc định là <strong>số CMND/CCCD</strong></li>
                      <li>Sinh viên nên đổi mật khẩu sau lần đăng nhập đầu tiên</li>
                      <li>Click nút Copy để sao chép thông tin</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-2">
                <Button 
                  className="flex-1"
                  onClick={() => {
                    setShowAccountInfo(false);
                    setNewAccountInfo(null);
                  }}
                >
                  Đã Hiểu
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
