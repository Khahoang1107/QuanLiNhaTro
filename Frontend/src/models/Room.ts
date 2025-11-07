// Model: Room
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

export type RoomStatus = 'empty' | 'occupied' | 'maintenance';
