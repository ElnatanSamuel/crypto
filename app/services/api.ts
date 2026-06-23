import Constants from 'expo-constants';

const API_URL = Constants.expoConfig?.extra?.apiUrl || process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

interface RequestOptions {
  method?: string;
  body?: any;
  token?: string;
}

async function request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// =============================================
// COINS
// =============================================
export async function getPrices(ids: string[], token?: string) {
  return request(`/api/coins?ids=${ids.join(',')}`, { token });
}

export async function getMarkets(page = 1, perPage = 20, order = 'market_cap_desc', token?: string) {
  return request(`/api/coins/markets?page=${page}&per_page=${perPage}&order=${order}`, { token });
}

export async function getCoinDetail(id: string, token?: string) {
  return request(`/api/coins/${id}`, { token });
}

export async function getTrending(token?: string) {
  return request('/api/coins/trending', { token });
}

// =============================================
// PORTFOLIO
// =============================================
export async function getPortfolio(token: string) {
  return request('/api/portfolio', { token });
}

export async function addHolding(data: {
  coin_id: string;
  symbol: string;
  name: string;
  amount: number;
  avg_buy_price?: number;
}, token: string) {
  return request('/api/portfolio', { method: 'POST', body: data, token });
}

export async function removeHolding(coinId: string, token: string) {
  return request(`/api/portfolio/${coinId}`, { method: 'DELETE', token });
}

// =============================================
// TRANSACTIONS
// =============================================
export async function getTransactions(limit = 50, offset = 0, token: string) {
  return request(`/api/transactions?limit=${limit}&offset=${offset}`, { token });
}

export async function createTransaction(data: {
  type: string;
  coin_id: string;
  symbol: string;
  amount: number;
  price?: number;
  value?: number;
  address?: string;
}, token: string) {
  return request('/api/transactions', { method: 'POST', body: data, token });
}

// =============================================
// WATCHLIST
// =============================================
export async function getWatchlist(token: string) {
  return request('/api/watchlist', { token });
}

export async function addToWatchlist(data: { coin_id: string; symbol: string; name: string }, token: string) {
  return request('/api/watchlist', { method: 'POST', body: data, token });
}

export async function removeFromWatchlist(coinId: string, token: string) {
  return request(`/api/watchlist/${coinId}`, { method: 'DELETE', token });
}

// =============================================
// ALERTS
// =============================================
export async function getAlerts(token: string) {
  return request('/api/alerts', { token });
}

export async function createAlert(data: {
  coin_id: string;
  symbol: string;
  target_price: number;
  direction: 'above' | 'below';
}, token: string) {
  return request('/api/alerts', { method: 'POST', body: data, token });
}

export async function deleteAlert(alertId: string, token: string) {
  return request(`/api/alerts/${alertId}`, { method: 'DELETE', token });
}

// =============================================
// RECURRING BUYS
// =============================================
export async function getRecurringBuys(token: string) {
  return request('/api/recurring', { token });
}

export async function createRecurringBuy(data: {
  coin_id: string;
  symbol: string;
  amount: number;
  frequency: string;
  next_buy_date: string;
}, token: string) {
  return request('/api/recurring', { method: 'POST', body: data, token });
}

export async function updateRecurringBuy(id: string, updates: Record<string, any>, token: string) {
  return request(`/api/recurring/${id}`, { method: 'PATCH', body: updates, token });
}

export async function deleteRecurringBuy(id: string, token: string) {
  return request(`/api/recurring/${id}`, { method: 'DELETE', token });
}

// =============================================
// NEWS
// =============================================
export async function getNews(token: string) {
  return request('/api/news', { token });
}

// =============================================
// NOTIFICATIONS
// =============================================
export async function getNotifications(token: string) {
  return request('/api/notifications', { token });
}

export async function markNotificationRead(id: string, token: string) {
  return request(`/api/notifications/${id}/read`, { method: 'PATCH', token });
}

export async function markAllNotificationsRead(token: string) {
  return request('/api/notifications/read-all', { method: 'PATCH', token });
}

// =============================================
// PROFILE
// =============================================
export async function getProfile(token: string) {
  return request('/api/profile', { token });
}

export async function updateProfile(data: Record<string, any>, token: string) {
  return request('/api/profile', { method: 'PATCH', body: data, token });
}
