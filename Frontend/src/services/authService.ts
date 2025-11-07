// Auth Service - Xử lý authentication
import type { User, UserCredentials, UserSession } from '../models';
import { dataService } from './dataService';

class AuthService {
  private readonly STORAGE_KEY = 'user';

  /**
   * Đăng nhập
   */
  async login(credentials: UserCredentials): Promise<UserSession> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const user = dataService.getUsers().find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error('Email hoặc mật khẩu không đúng');
    }

    const session: UserSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    };

    this.saveSession(session);
    return session;
  }

  /**
   * Đăng xuất
   */
  logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  /**
   * Lấy session hiện tại
   */
  getSession(): UserSession | null {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  }

  /**
   * Lưu session
   */
  saveSession(session: UserSession): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(session));
  }

  /**
   * Kiểm tra đã đăng nhập
   */
  isAuthenticated(): boolean {
    return this.getSession() !== null;
  }

  /**
   * Kiểm tra role
   */
  hasRole(role: 'admin' | 'student'): boolean {
    const session = this.getSession();
    return session?.role === role;
  }
}

export const authService = new AuthService();
