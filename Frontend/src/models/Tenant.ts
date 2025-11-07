// Model: Tenant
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
