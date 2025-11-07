import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Building2, Users, FileText, Receipt, AlertCircle, TrendingUp, Calendar, Clock, DollarSign, Sparkles, Activity, Crown, Zap, Bell } from 'lucide-react';
import { mockRooms, mockTenants, mockInvoices, mockContracts } from '../../services/dataService';
import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, BarChart, Bar } from 'recharts';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [activities, setActivities] = useState<Array<{ id: number; type: string; message: string; time: string; icon: string }>>([]);

  useEffect(() => {
    setMounted(true);
    
    // Simulate real-time activities
    const mockActivities = [
      { id: 1, type: 'payment', message: 'Nguyễn Văn A đã thanh toán hóa đơn tháng 1', time: '2 phút trước', icon: '💰' },
      { id: 2, type: 'contract', message: 'Hợp đồng mới được tạo cho phòng 102', time: '15 phút trước', icon: '📝' },
      { id: 3, type: 'tenant', message: 'Sinh viên mới đăng ký xem phòng', time: '1 giờ trước', icon: '👤' },
      { id: 4, type: 'maintenance', message: 'Phòng 105 hoàn thành bảo trì', time: '2 giờ trước', icon: '🔧' },
      { id: 5, type: 'alert', message: 'Hóa đơn phòng 103 sắp đến hạn', time: '3 giờ trước', icon: '⚠️' },
    ];
    setActivities(mockActivities);
  }, []);

  // Calculate statistics
  const totalRooms = mockRooms.length;
  const emptyRooms = mockRooms.filter(r => r.status === 'empty').length;
  const occupiedRooms = mockRooms.filter(r => r.status === 'occupied').length;
  const maintenanceRooms = mockRooms.filter(r => r.status === 'maintenance').length;
  const totalTenants = mockTenants.length;
  const activeContracts = mockContracts.filter(c => c.status === 'active').length;
  
  const currentMonth = '2025-01';
  const monthlyInvoices = mockInvoices.filter(inv => inv.month === currentMonth);
  const monthlyRevenue = monthlyInvoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total, 0);
  const unpaidInvoices = monthlyInvoices.filter(inv => inv.status === 'unpaid');

  // Revenue chart data (last 6 months)
  const revenueData = [
    { month: 'Th 8', revenue: 42.5, target: 40 },
    { month: 'Th 9', revenue: 45.2, target: 45 },
    { month: 'Th 10', revenue: 48.8, target: 48 },
    { month: 'Th 11', revenue: 51.3, target: 50 },
    { month: 'Th 12', revenue: 54.7, target: 52 },
    { month: 'Th 1', revenue: monthlyRevenue / 1000000, target: 55 },
  ];

  // Room status pie chart data
  const roomStatusData = [
    { name: 'Đã thuê', value: occupiedRooms, color: '#3b82f6' },
    { name: 'Trống', value: emptyRooms, color: '#10b981' },
    { name: 'Bảo trì', value: maintenanceRooms, color: '#ef4444' },
  ];

  // Top rooms by revenue
  const topRooms = mockRooms
    .map(room => {
      const roomInvoices = mockInvoices.filter(inv => inv.roomId === room.id && inv.status === 'paid');
      const revenue = roomInvoices.reduce((sum, inv) => sum + inv.total, 0);
      return { ...room, revenue };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const stats = [
    {
      name: 'Tổng số phòng',
      value: totalRooms,
      detail: `${emptyRooms} trống, ${occupiedRooms} đã thuê`,
      icon: Building2,
      emoji: '🏠',
      gradient: 'from-blue-500 via-blue-600 to-indigo-600',
      bgGradient: 'from-blue-50 via-blue-100 to-indigo-100',
      change: '+2.5%',
      positive: true
    },
    {
      name: 'Số sinh viên',
      value: totalTenants,
      detail: `${activeContracts} hợp đồng hoạt động`,
      icon: Users,
      emoji: '👥',
      gradient: 'from-emerald-500 via-green-600 to-teal-600',
      bgGradient: 'from-emerald-50 via-green-100 to-teal-100',
      change: '+12.3%',
      positive: true
    },
    {
      name: 'Doanh thu tháng này',
      value: `${(monthlyRevenue / 1000000).toFixed(1)}tr`,
      detail: `${monthlyInvoices.length} hoá đơn`,
      icon: TrendingUp,
      emoji: '💰',
      gradient: 'from-purple-500 via-fuchsia-600 to-pink-600',
      bgGradient: 'from-purple-50 via-fuchsia-100 to-pink-100',
      change: '+8.1%',
      positive: true
    },
    {
      name: 'Chưa thanh toán',
      value: unpaidInvoices.length,
      detail: `${(unpaidInvoices.reduce((s, i) => s + i.total, 0) / 1000000).toFixed(1)}tr cần thu`,
      icon: AlertCircle,
      emoji: '⚠️',
      gradient: 'from-orange-500 via-red-600 to-rose-600',
      bgGradient: 'from-orange-50 via-red-100 to-rose-100',
      change: '-3.2%',
      positive: false
    },
  ];

  const recentInvoices = mockInvoices
    .filter(inv => inv.month === currentMonth)
    .slice(0, 5);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      paid: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
      unpaid: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white',
      overdue: 'bg-gradient-to-r from-red-500 to-rose-500 text-white'
    };
    const labels = {
      paid: '✓ Đã thanh toán',
      unpaid: '⏳ Chưa thanh toán',
      overdue: '⚠️ Quá hạn'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs ${styles[status as keyof typeof styles]} shadow-sm`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-lg border border-gray-200 rounded-xl p-3 shadow-xl">
          <p className="text-sm text-gray-600">{payload[0].payload.month}</p>
          <p className="text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {payload[0].value.toFixed(1)} triệu
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 relative">
      {/* Animated background mesh gradient */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Welcome Banner with Glass Morphism */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border border-white/30 shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-white/90 text-sm mb-1">
                  <Clock className="w-4 h-4" />
                  <span>
                    {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
                <h1 className="text-4xl text-white">Chào mừng trở lại! 👋</h1>
              </div>
            </div>
            <p className="text-white/90 text-lg ml-14">Hệ thống đang hoạt động tốt với <span className="font-semibold">{occupiedRooms}/{totalRooms}</span> phòng đã cho thuê</p>
          </div>
          
          <div className="hidden lg:flex items-center gap-4">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-lg">
              <div className="text-center">
                <div className="text-3xl mb-1">🎯</div>
                <p className="text-white/80 text-xs mb-1">Mục tiêu tháng</p>
                <p className="text-white text-xl">55tr</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 shadow-lg">
              <div className="text-center">
                <div className="text-3xl mb-1">⚡</div>
                <p className="text-white/80 text-xs mb-1">Đạt được</p>
                <p className="text-white text-xl">{((monthlyRevenue/55000000)*100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Animated decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 animate-pulse animation-delay-1000" />
      </motion.div>

      {/* Stats Grid with Animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group bg-gradient-to-br from-white to-gray-50">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`h-1.5 bg-gradient-to-r ${stat.gradient} shadow-lg`} />
                
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="relative">
                      <div className={`w-16 h-16 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
                        <span className="text-3xl filter drop-shadow-md">{stat.emoji}</span>
                      </div>
                      <div className={`absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br ${stat.gradient} rounded-full flex items-center justify-center text-white text-xs animate-pulse`}>
                        <Sparkles className="w-3 h-3" />
                      </div>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-xs ${stat.positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} shadow-sm`}>
                      {stat.change}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-600 mb-2">{stat.name}</p>
                    <p className={`text-4xl mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Activity className="w-3 h-3" />
                      {stat.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={mounted ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 shadow-xl overflow-hidden bg-gradient-to-br from-white to-purple-50">
            <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      📈 Biểu Đồ Doanh Thu
                      <Zap className="w-4 h-4 text-yellow-500 animate-pulse" />
                    </CardTitle>
                    <p className="text-xs text-gray-500 mt-1">6 tháng gần nhất</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#a855f7" 
                    strokeWidth={3}
                    fill="url(#colorRevenue)" 
                    name="Doanh thu (triệu)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="url(#colorTarget)" 
                    name="Mục tiêu (triệu)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Room Status Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={mounted ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="border-0 shadow-xl h-full bg-gradient-to-br from-white to-blue-50">
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-indigo-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    🏠 Tình Trạng Phòng
                  </CardTitle>
                  <p className="text-xs text-gray-500 mt-1">Tổng {totalRooms} phòng</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={roomStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {roomStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Section: Recent Activity & Top Rooms */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Invoices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-emerald-50">
            <CardHeader className="border-b bg-gradient-to-r from-emerald-50 to-teal-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Receipt className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    💳 Hoá Đơn Gần Đây
                  </CardTitle>
                  <p className="text-xs text-gray-500 mt-1">{recentInvoices.length} hoá đơn tháng này</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y max-h-[400px] overflow-y-auto">
                {recentInvoices.map((invoice, idx) => {
                  const tenant = mockTenants.find(t => t.id === invoice.tenantId);
                  const room = mockRooms.find(r => r.id === invoice.roomId);
                  return (
                    <motion.div
                      key={invoice.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={mounted ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: 0.7 + idx * 0.1 }}
                      className="flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <span className="text-white">{room?.roomNumber}</span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-900">{tenant?.name}</p>
                          <p className="text-xs text-gray-500">Phòng {room?.roomNumber}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900 mb-1">{formatCurrency(invoice.total)}</p>
                        {getStatusBadge(invoice.status)}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Rooms by Revenue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-yellow-50">
            <CardHeader className="border-b bg-gradient-to-r from-yellow-50 to-orange-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    👑 Top Phòng Doanh Thu
                  </CardTitle>
                  <p className="text-xs text-gray-500 mt-1">5 phòng hàng đầu</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {topRooms.map((room, idx) => (
                  <motion.div
                    key={room.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={mounted ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.8 + idx * 0.1 }}
                    className="flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-orange-50 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
                        idx === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                        idx === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-400' :
                        idx === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-500' :
                        'bg-gradient-to-br from-gray-200 to-gray-300'
                      } group-hover:scale-110 transition-transform`}>
                        <span className="text-white text-lg">{idx + 1}</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-900">Phòng {room.roomNumber}</p>
                        <p className="text-xs text-gray-500">{room.floor}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                        {formatCurrency(room.revenue)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-pink-50">
            <CardHeader className="border-b bg-gradient-to-r from-pink-50 to-rose-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg relative">
                  <Bell className="w-6 h-6 text-white" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center animate-pulse">
                    {activities.length}
                  </span>
                </div>
                <div>
                  <CardTitle className="flex items-center gap-2">
                    🔔 Hoạt Động Gần Đây
                  </CardTitle>
                  <p className="text-xs text-gray-500 mt-1">Real-time updates</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y max-h-[400px] overflow-y-auto">
                {activities.map((activity, idx) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={mounted ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.9 + idx * 0.1 }}
                    className="p-4 hover:bg-gradient-to-r hover:from-pink-50 hover:to-rose-50 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform flex-shrink-0">
                        <span className="text-xl">{activity.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 mb-1 leading-relaxed">{activity.message}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}

