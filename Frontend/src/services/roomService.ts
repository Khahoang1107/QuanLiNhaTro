// Room Service - Quản lý phòng
import type { Room, RoomStatus } from '../models';
import { dataService } from './dataService';

class RoomService {
  /**
   * Lấy tất cả phòng
   */
  async getRooms(): Promise<Room[]> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
    return dataService.getRooms();
  }

  /**
   * Lấy phòng theo ID
   */
  async getRoomById(id: string): Promise<Room | undefined> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return dataService.getRoomById(id);
  }

  /**
   * Lấy phòng theo trạng thái
   */
  async getRoomsByStatus(status: RoomStatus): Promise<Room[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    const rooms = dataService.getRooms();
    return rooms.filter(room => room.status === status);
  }

  /**
   * Lấy phòng trống
   */
  async getEmptyRooms(): Promise<Room[]> {
    return this.getRoomsByStatus('empty');
  }

  /**
   * Cập nhật phòng
   */
  async updateRoom(id: string, updates: Partial<Room>): Promise<Room> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // TODO: Implement actual update logic
    const room = dataService.getRoomById(id);
    if (!room) {
      throw new Error('Phòng không tồn tại');
    }
    return { ...room, ...updates };
  }

  /**
   * Thống kê phòng
   */
  async getRoomStatistics(): Promise<{
    total: number;
    empty: number;
    occupied: number;
    maintenance: number;
  }> {
    const rooms = await this.getRooms();
    return {
      total: rooms.length,
      empty: rooms.filter(r => r.status === 'empty').length,
      occupied: rooms.filter(r => r.status === 'occupied').length,
      maintenance: rooms.filter(r => r.status === 'maintenance').length,
    };
  }
}

export const roomService = new RoomService();
