import { useQuery } from '@tanstack/react-query';
import api from '../services/api';

export function useDashboardSummary() {
  return useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const { data } = await api.get('/dashboard');
      return data.data;
    }
  });
}
