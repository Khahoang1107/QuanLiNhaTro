// Custom hook for rooms data
import { useState, useEffect } from 'react';
import type { Room, RoomStatus } from '../models';
import { roomService } from '../services';

export const useRooms = (status?: RoomStatus) => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const data = status
          ? await roomService.getRoomsByStatus(status)
          : await roomService.getRooms();
        setRooms(data);
        setError(null);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [status]);

  return { rooms, loading, error };
};
