// Data Service - Quản lý Mock Data (sẽ thay bằng API calls sau)
import type { Room, Tenant, Contract, Invoice, Service, UpdateRequest, User } from '../models';

// Mock data storage
const mockRooms: Room[] = [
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

const mockTenants: Tenant[] = [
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

const mockContracts: Contract[] = [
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

const mockInvoices: Invoice[] = [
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

const mockServices: Service[] = [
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

const mockUsers: User[] = [
  {
    id: 'admin1',
    name: 'Admin',
    email: 'admin@tronho.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    password: 'student123',
    role: 'student',
    tenantId: '1'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    password: 'student123',
    role: 'student',
    tenantId: '2'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    password: 'student123',
    role: 'student',
    tenantId: '3'
  }
];

const mockUpdateRequests: UpdateRequest[] = [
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

// Data Service Class
class DataService {
  // Rooms
  getRooms(): Room[] {
    return [...mockRooms];
  }

  getRoomById(id: string): Room | undefined {
    return mockRooms.find(room => room.id === id);
  }

  // Tenants
  getTenants(): Tenant[] {
    return [...mockTenants];
  }

  getTenantById(id: string): Tenant | undefined {
    return mockTenants.find(tenant => tenant.id === id);
  }

  // Contracts
  getContracts(): Contract[] {
    return [...mockContracts];
  }

  getContractById(id: string): Contract | undefined {
    return mockContracts.find(contract => contract.id === id);
  }

  // Invoices
  getInvoices(): Invoice[] {
    return [...mockInvoices];
  }

  getInvoiceById(id: string): Invoice | undefined {
    return mockInvoices.find(invoice => invoice.id === id);
  }

  getInvoicesByTenantId(tenantId: string): Invoice[] {
    return mockInvoices.filter(invoice => invoice.tenantId === tenantId);
  }

  // Services
  getServices(): Service[] {
    return [...mockServices];
  }

  getServiceById(id: string): Service | undefined {
    return mockServices.find(service => service.id === id);
  }

  // Users
  getUsers(): User[] {
    return [...mockUsers];
  }

  getUserById(id: string): User | undefined {
    return mockUsers.find(user => user.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return mockUsers.find(user => user.email === email);
  }

  // Update Requests
  getUpdateRequests(): UpdateRequest[] {
    return [...mockUpdateRequests];
  }

  getUpdateRequestById(id: string): UpdateRequest | undefined {
    return mockUpdateRequests.find(request => request.id === id);
  }
}

// Export singleton instance
export const dataService = new DataService();

// Re-export for backward compatibility
export { mockRooms, mockTenants, mockContracts, mockInvoices, mockServices };
