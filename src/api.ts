import type { DailyRecord } from './components/MainLayout';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 
const API_BASE_URL = import.meta.env.PROD 
  ? '/api' 
  : 'http://localhost:3001/api';

// 建议改为：
// fetch(`${API_BASE_URL}/auth/login`, ...)';

type User = {
  id: string;
  phone: string;
  nickname: string;
};

type AuthPayload = {
  token: string;
  user: User;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.message || '请求失败');
  }
  return data as T;
}

export function login(phone: string, password: string) {
  return request<AuthPayload>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  });
}

export function register(phone: string, password: string, nickname: string) {
  return request<AuthPayload>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ phone, password, nickname }),
  });
}

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export async function fetchRecords(token: string) {
  const data = await request<{ records: Record<string, DailyRecord> }>('/api/records', {
    headers: authHeaders(token),
  });
  return data.records;
}

export async function saveRecord(token: string, record: DailyRecord) {
  await request<{ ok: boolean }>(`/api/records/${record.date}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify({
      status: record.status,
      brandName: record.brandName,
      price: record.price,
    }),
  });
}
