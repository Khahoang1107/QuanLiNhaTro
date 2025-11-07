// Model: User
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Optional vì không nên expose ra ngoài
  role: 'admin' | 'student';
  tenantId?: string;
}

export interface UserCredentials {
  email: string;
  password: string;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  tenantId?: string;
}
