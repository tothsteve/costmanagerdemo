const BASE = '/api';

export interface CostCategory {
  id: number;
  type: string;
  valid_from: string;
  valid_to: string | null;
}

export interface Cost {
  id: number;
  amount: string;
  currency: 'EUR' | 'USD' | 'HUF';
  cost_category: number;
  category_name: string;
  cost_date: string;
  description: string;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(JSON.stringify(body));
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  categories: {
    list: () => request<CostCategory[]>('/categories/'),
    create: (data: Partial<CostCategory>) =>
      request<CostCategory>('/categories/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: number, data: Partial<CostCategory>) =>
      request<CostCategory>(`/categories/${id}/`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: number) =>
      request<void>(`/categories/${id}/`, { method: 'DELETE' }),
  },
  costs: {
    list: () => request<Cost[]>('/costs/'),
    create: (data: Partial<Cost>) =>
      request<Cost>('/costs/', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: number, data: Partial<Cost>) =>
      request<Cost>(`/costs/${id}/`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: number) =>
      request<void>(`/costs/${id}/`, { method: 'DELETE' }),
  },
};
