import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Mail, Phone, IdCard, School, MapPin, Calendar, Users, Edit, CheckCircle2, Send } from 'lucide-react';
import { mockTenants, addUpdateRequest, type UpdateRequest } from '../../lib/mockData';
import { motion } from 'motion/react';

export default function StudentProfile() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    university: '',
    hometown: '',
    emergencyContact: '',
    emergencyPhone: '',
    note: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  // Get logged in user's tenant ID from localStorage
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const tenantId = user?.tenantId;

  const tenant = mockTenants.find(t => t.id === tenantId);

  if (!tenant) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-gray-500">Không tìm thấy thông tin cá nhân</p>
        </CardContent>
      </Card>
    );
  }

  const infoItems = [
    { icon: Mail, label: 'Email', value: tenant.email, field: 'email' },
    { icon: Phone, label: 'Số điện thoại', value: tenant.phone, field: 'phone' },
    { icon: IdCard, label: 'CMND/CCCD', value: tenant.idCard, field: 'idCard', disabled: true },
    { icon: Calendar, label: 'Ngày sinh', value: new Date(tenant.dateOfBirth).toLocaleDateString('vi-VN'), field: 'dateOfBirth', disabled: true },
    { icon: School, label: 'Trường học', value: tenant.university, field: 'university' },
    { icon: MapPin, label: 'Quê quán', value: tenant.hometown, field: 'hometown' },
  ];

  const handleOpenDialog = () => {
    setFormData({
      email: tenant.email,
      phone: tenant.phone,
      university: tenant.university,
      hometown: tenant.hometown,
      emergencyContact: tenant.emergencyContact,
      emergencyPhone: tenant.emergencyPhone,
      note: ''
    });
    setIsDialogOpen(true);
    setShowSuccess(false);
  };

  const handleSubmitRequest = () => {
    const changes: { field: string; oldValue: string; newValue: string }[] = [];

    if (formData.email !== tenant.email) {
      changes.push({ field: 'Email', oldValue: tenant.email, newValue: formData.email });
    }
    if (formData.phone !== tenant.phone) {
      changes.push({ field: 'Số điện thoại', oldValue: tenant.phone, newValue: formData.phone });
    }
    if (formData.university !== tenant.university) {
      changes.push({ field: 'Trường học', oldValue: tenant.university, newValue: formData.university });
    }
    if (formData.hometown !== tenant.hometown) {
      changes.push({ field: 'Quê quán', oldValue: tenant.hometown, newValue: formData.hometown });
    }
    if (formData.emergencyContact !== tenant.emergencyContact) {
      changes.push({ field: 'Liên hệ khẩn cấp', oldValue: tenant.emergencyContact, newValue: formData.emergencyContact });
    }
    if (formData.emergencyPhone !== tenant.emergencyPhone) {
      changes.push({ field: 'SĐT khẩn cấp', oldValue: tenant.emergencyPhone, newValue: formData.emergencyPhone });
    }

    if (changes.length === 0) {
      alert('Bạn chưa thay đổi thông tin nào!');
      return;
    }

    const newRequest: UpdateRequest = {
      id: Date.now().toString(),
      tenantId: tenant.id,
      tenantName: tenant.name,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      changes,
      note: formData.note
    };

    addUpdateRequest(newRequest);
    setShowSuccess(true);

    setTimeout(() => {
      setIsDialogOpen(false);
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Thông Tin Cá Nhân</h1>
        <p className="text-gray-600">Xem và quản lý thông tin của bạn</p>
      </div>

      {/* Main Profile Card */}
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl text-blue-600">{tenant.name.charAt(0)}</span>
            </div>
            <div>
              <CardTitle className="text-2xl">{tenant.name}</CardTitle>
              <p className="text-sm text-gray-500 mt-1">
                {tenant.moveInDate 
                  ? `Chuyển vào: ${new Date(tenant.moveInDate).toLocaleDateString('vi-VN')}`
                  : 'Chưa chuyển vào'
                }
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {infoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{item.label}</p>
                    <p className="text-gray-900 mt-1">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact Card */}
      <Card>
        <CardHeader>
          <CardTitle>Liên Hệ Khẩn Cấp</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Tên người liên hệ</p>
                <p className="text-gray-900 mt-1">{tenant.emergencyContact}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Số điện thoại</p>
                <p className="text-gray-900 mt-1">{tenant.emergencyPhone}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Notice */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl" />
        <CardContent className="p-4 relative">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-blue-800">
              💡 Cần cập nhật thông tin cá nhân? Gửi yêu cầu cho quản lý nhà trọ!
            </p>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={handleOpenDialog}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Yêu Cầu Cập Nhật
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-2">
                    <span className="text-2xl">📝</span>
                    Yêu Cầu Cập Nhật Thông Tin
                  </DialogTitle>
                  <DialogDescription>
                    Điền thông tin mới bạn muốn cập nhật. Admin sẽ xem xét và phê duyệt yêu cầu của bạn.
                  </DialogDescription>
                </DialogHeader>

                {showSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-xl text-green-700 mb-2">Gửi Yêu Cầu Thành Công! 🎉</h3>
                    <p className="text-gray-600">Admin sẽ xem xét và cập nhật thông tin cho bạn sớm nhất.</p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="email@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Số điện thoại</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="09xxxxxxxx"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="university">Trường học</Label>
                        <Input
                          id="university"
                          value={formData.university}
                          onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                          placeholder="Tên trường đại học"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="hometown">Quê quán</Label>
                        <Input
                          id="hometown"
                          value={formData.hometown}
                          onChange={(e) => setFormData({ ...formData, hometown: e.target.value })}
                          placeholder="Tỉnh/Thành phố"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyContact">Người liên hệ khẩn cấp</Label>
                        <Input
                          id="emergencyContact"
                          value={formData.emergencyContact}
                          onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                          placeholder="Họ tên người liên hệ"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="emergencyPhone">SĐT khẩn cấp</Label>
                        <Input
                          id="emergencyPhone"
                          value={formData.emergencyPhone}
                          onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                          placeholder="09xxxxxxxx"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="note">Ghi chú (tùy chọn)</Label>
                      <Textarea
                        id="note"
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        placeholder="Lý do cập nhật hoặc ghi chú thêm..."
                        rows={3}
                      />
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        ⚠️ <strong>Lưu ý:</strong> CMND/CCCD và Ngày sinh không thể thay đổi. Nếu cần cập nhật, vui lòng liên hệ trực tiếp với quản lý.
                      </p>
                    </div>

                    <div className="flex gap-3 justify-end pt-4">
                      <Button
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                      >
                        Hủy
                      </Button>
                      <Button
                        onClick={handleSubmitRequest}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Gửi Yêu Cầu
                      </Button>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

