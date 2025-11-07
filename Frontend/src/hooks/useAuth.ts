// Custom hook for authentication
import { useAuthContext } from '../contexts';

export const useAuth = () => {
  return useAuthContext();
};
