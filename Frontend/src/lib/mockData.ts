// Mock data for the application

export interface Room {
  id: string;
  roomNumber: string;
  floor: number;
  area: number; // m2
  price: number;
  status: 'empty' | 'occupied' | 'maintenance';
  description: string;
  images: string[];
  maxOccupants: number;
  currentOccupants: number;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  idCard: string;
  dateOfBirth: string;
  university: string;
  hometown: string;
  roomId?: string;
  moveInDate?: string;
  emergencyContact: string;
  emergencyPhone: string;
}

export interface Contract {
  id: string;
  tenantId: string;
  roomId: string;
  startDate: string;
  endDate: string;
  deposit: number;
  monthlyRent: number;
  terms: string;
  status: 'active' | 'expired' | 'terminated';
  signedDate: string;
}

export interface Invoice {
  id: string;
  contractId: string;
  tenantId: string;
  roomId: string;
  month: string; // YYYY-MM
  roomPrice: number;
  electricityUsage: number; // kWh
  electricityPrice: number;
  waterUsage: number; // m3
  waterPrice: number;
  services: { name: string; price: number }[];
  total: number;
  status: 'paid' | 'unpaid' | 'overdue';
  dueDate: string;
  paidDate?: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
}

export interface UpdateRequest {
  id: string;
  tenantId: string;
  tenantName: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  changes: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
  note?: string;
  reviewDate?: string;
  reviewNote?: string;
}

export const mockRooms: Room[] = [
  {
    id: '1',
    roomNumber: '101',
    floor: 1,
    area: 20,
    price: 2000000,
    status: 'occupied',
    description: 'Phòng đầy đủ tiện nghi, có ban công',
    images: [],
    maxOccupants: 2,
    currentOccupants: 2
  },
  {
    id: '2',
    roomNumber: '102',
    floor: 1,
    area: 18,
    price: 1800000,
    status: 'empty',
    description: 'Phòng thoáng mát, gần cầu thang',
    images: [],
    maxOccupants: 2,
    currentOccupants: 0
  },
  {
    id: '3',
    roomNumber: '201',
    floor: 2,
    area: 25,
    price: 2500000,
    status: 'occupied',
    description: 'Phòng rộng, view đẹp',
    images: [],
    maxOccupants: 3,
    currentOccupants: 2
  },
  {
    id: '4',
    roomNumber: '202',
    floor: 2,
    area: 22,
    price: 2200000,
    status: 'empty',
    description: 'Phòng có gác lửng',
    images: [],
    maxOccupants: 2,
    currentOccupants: 0
  },
  {
    id: '5',
    roomNumber: '301',
    floor: 3,
    area: 20,
    price: 2000000,
    status: 'maintenance',
    description: 'Đang sửa chữa hệ thống điện',
    images: [],
    maxOccupants: 2,
    currentOccupants: 0
  }
];

export const mockTenants: Tenant[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    phone: '0901234567',
    idCard: '001234567890',
    dateOfBirth: '2002-05-15',
    university: 'Đại học Bách Khoa',
    hometown: 'Hà Nội',
    roomId: '1',
    moveInDate: '2024-09-01',
    emergencyContact: 'Nguyễn Văn B',
    emergencyPhone: '0912345678'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    phone: '0907654321',
    idCard: '001234567891',
    dateOfBirth: '2003-08-20',
    university: 'Đại học Kinh Tế',
    hometown: 'Hải Phòng',
    roomId: '1',
    moveInDate: '2024-09-01',
    emergencyContact: 'Trần Văn C',
    emergencyPhone: '0923456789'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    phone: '0903456789',
    idCard: '001234567892',
    dateOfBirth: '2002-12-10',
    university: 'Đại học Y',
    hometown: 'Nam Định',
    roomId: '3',
    moveInDate: '2024-10-01',
    emergencyContact: 'Lê Thị D',
    emergencyPhone: '0934567890'
  }
];

export const mockContracts: Contract[] = [
  {
    id: '1',
    tenantId: '1',
    roomId: '1',
    startDate: '2024-09-01',
    endDate: '2025-08-31',
    deposit: 4000000,
    monthlyRent: 2000000,
    terms: 'Thanh toán trước ngày 5 hàng tháng. Không được nuôi thú cưng. Giữ gìn vệ sinh chung.',
    status: 'active',
    signedDate: '2024-08-25'
  },
  {
    id: '2',
    tenantId: '2',
    roomId: '1',
    startDate: '2024-09-01',
    endDate: '2025-08-31',
    deposit: 4000000,
    monthlyRent: 2000000,
    terms: 'Thanh toán trước ngày 5 hàng tháng. Không được nuôi thú cưng. Giữ gìn vệ sinh chung.',
    status: 'active',
    signedDate: '2024-08-25'
  },
  {
    id: '3',
    tenantId: '3',
    roomId: '3',
    startDate: '2024-10-01',
    endDate: '2025-09-30',
    deposit: 5000000,
    monthlyRent: 2500000,
    terms: 'Thanh toán trước ngày 5 hàng tháng. Không được nuôi thú cưng. Giữ gìn vệ sinh chung.',
    status: 'active',
    signedDate: '2024-09-25'
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    contractId: '1',
    tenantId: '1',
    roomId: '1',
    month: '2025-01',
    roomPrice: 2000000,
    electricityUsage: 150,
    electricityPrice: 525000,
    waterUsage: 8,
    waterPrice: 80000,
    services: [
      { name: 'Internet', price: 100000 },
      { name: 'Gửi xe', price: 50000 }
    ],
    total: 2755000,
    status: 'paid',
    dueDate: '2025-01-05',
    paidDate: '2025-01-03'
  },
  {
    id: '2',
    contractId: '2',
    tenantId: '2',
    roomId: '1',
    month: '2025-01',
    roomPrice: 2000000,
    electricityUsage: 150,
    electricityPrice: 525000,
    waterUsage: 8,
    waterPrice: 80000,
    services: [
      { name: 'Internet', price: 100000 },
      { name: 'Gửi xe', price: 50000 }
    ],
    total: 2755000,
    status: 'unpaid',
    dueDate: '2025-01-05'
  },
  {
    id: '3',
    contractId: '3',
    tenantId: '3',
    roomId: '3',
    month: '2025-01',
    roomPrice: 2500000,
    electricityUsage: 180,
    electricityPrice: 630000,
    waterUsage: 10,
    waterPrice: 100000,
    services: [
      { name: 'Internet', price: 100000 }
    ],
    total: 3330000,
    status: 'unpaid',
    dueDate: '2025-01-05'
  },
  {
    id: '4',
    contractId: '1',
    tenantId: '1',
    roomId: '1',
    month: '2024-12',
    roomPrice: 2000000,
    electricityUsage: 140,
    electricityPrice: 490000,
    waterUsage: 7,
    waterPrice: 70000,
    services: [
      { name: 'Internet', price: 100000 },
      { name: 'Gửi xe', price: 50000 }
    ],
    total: 2710000,
    status: 'paid',
    dueDate: '2024-12-05',
    paidDate: '2024-12-04'
  }
];

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Điện',
    price: 3500,
    unit: 'kWh',
    description: 'Giá điện sinh hoạt'
  },
  {
    id: '2',
    name: 'Nước',
    price: 10000,
    unit: 'm³',
    description: 'Giá nước sinh hoạt'
  },
  {
    id: '3',
    name: 'Internet',
    price: 100000,
    unit: 'tháng',
    description: 'Wifi tốc độ cao'
  },
  {
    id: '4',
    name: 'Gửi xe',
    price: 50000,
    unit: 'tháng/xe',
    description: 'Gửi xe máy trong khuôn viên'
  },
  {
    id: '5',
    name: 'Rác',
    price: 20000,
    unit: 'tháng',
    description: 'Phí vệ sinh chung'
  }
];

// Mock user data
export const mockUsers = [
  {
    id: 'admin1',
    name: 'Admin',
    email: 'admin@tronho.com',
    password: 'admin123',
    role: 'admin' as const
  },
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    password: 'student123',
    role: 'student' as const,
    tenantId: '1'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    password: 'student123',
    role: 'student' as const,
    tenantId: '2'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    password: 'student123',
    role: 'student' as const,
    tenantId: '3'
  }
];

// Export mutable array for dynamic user management
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'student';
  tenantId?: string;
}

// Helper function to create student account from tenant
export const createStudentAccount = (tenant: Tenant): User => {
  return {
    id: tenant.id,
    name: tenant.name,
    email: tenant.email,
    password: tenant.idCard, // Mật khẩu mặc định là số CMND/CCCD
    role: 'student',
    tenantId: tenant.id
  };
};

// Helper function to get all users (including dynamically created ones)
let dynamicUsers = [...mockUsers];

export const getAllUsers = () => dynamicUsers;

export const addUser = (user: User) => {
  dynamicUsers = [...dynamicUsers.filter(u => u.id !== user.id), user];
};

export const removeUser = (userId: string) => {
  dynamicUsers = dynamicUsers.filter(u => u.id !== userId);
};

export const resetPassword = (userId: string, newPassword: string) => {
  const userIndex = dynamicUsers.findIndex(u => u.id === userId);
  if (userIndex >= 0) {
    dynamicUsers[userIndex] = { ...dynamicUsers[userIndex], password: newPassword };
  }
};

// Mock update requests
export const mockUpdateRequests: UpdateRequest[] = [
  {
    id: '1',
    tenantId: '2',
    tenantName: 'Trần Thị B',
    requestDate: '2025-11-05',
    status: 'pending',
    changes: [
      { field: 'Số điện thoại', oldValue: '0907654321', newValue: '0909999999' },
      { field: 'Email', oldValue: 'tranthib@email.com', newValue: 'tranthib.new@email.com' }
    ],
    note: 'Em đã đổi số điện thoại và email mới, mong admin cập nhật giúp em ạ.'
  },
  {
    id: '2',
    tenantId: '3',
    tenantName: 'Lê Văn C',
    requestDate: '2025-11-04',
    status: 'approved',
    changes: [
      { field: 'Liên hệ khẩn cấp', oldValue: 'Lê Thị D', newValue: 'Lê Văn E' },
      { field: 'SĐT khẩn cấp', oldValue: '0934567890', newValue: '0945678901' }
    ],
    note: 'Cập nhật thông tin người liên hệ khẩn cấp.',
    reviewDate: '2025-11-04',
    reviewNote: 'Đã xác nhận và cập nhật thông tin.'
  }
];

// Helper functions for update requests
let dynamicUpdateRequests = [...mockUpdateRequests];

export const getAllUpdateRequests = () => dynamicUpdateRequests;

export const addUpdateRequest = (request: UpdateRequest) => {
  dynamicUpdateRequests = [request, ...dynamicUpdateRequests];
};

export const updateRequestStatus = (
  requestId: string, 
  status: 'approved' | 'rejected', 
  reviewNote?: string
) => {
  const index = dynamicUpdateRequests.findIndex(r => r.id === requestId);
  if (index >= 0) {
    dynamicUpdateRequests[index] = {
      ...dynamicUpdateRequests[index],
      status,
      reviewDate: new Date().toISOString().split('T')[0],
      reviewNote
    };
  }
};