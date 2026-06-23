import { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';
import { useAuth } from '../context/AuthContext';

// =============================================
// usePrices - real-time coin prices
// =============================================
export function usePrices(ids: string[]) {
  const { token } = useAuth();
  const [data, setData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const prices = await api.getPrices(ids, token || undefined);
      setData(prices);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [ids.join(','), token]);

  useEffect(() => {
    if (ids.length > 0) refresh();
  }, [ids.join(',')]);

  return { data, loading, error, refresh };
}

// =============================================
// useMarkets - market data with pagination
// =============================================
export function useMarkets(page = 1, perPage = 20) {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const markets = await api.getMarkets(page, perPage, 'market_cap_desc', token || undefined);
      setData(markets);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, perPage, token]);

  useEffect(() => {
    refresh();
  }, [page, perPage]);

  return { data, loading, error, refresh };
}

// =============================================
// useCoinDetail - single coin detail
// =============================================
export function useCoinDetail(coinId: string) {
  const { token } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!coinId) return;
    try {
      setLoading(true);
      setError(null);
      const detail = await api.getCoinDetail(coinId, token || undefined);
      setData(detail);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [coinId, token]);

  useEffect(() => {
    refresh();
  }, [coinId]);

  return { data, loading, error, refresh };
}

// =============================================
// usePortfolio - user holdings
// =============================================
export function usePortfolio() {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const portfolio = await api.getPortfolio(token);
      setData(portfolio);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [token]);

  return { data, loading, error, refresh };
}

// =============================================
// useTransactions - user transactions
// =============================================
export function useTransactions(limit = 50) {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const txs = await api.getTransactions(limit, 0, token);
      setData(txs);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, limit]);

  useEffect(() => {
    refresh();
  }, [token, limit]);

  return { data, loading, error, refresh };
}

// =============================================
// useWatchlist - user watchlist
// =============================================
export function useWatchlist() {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const list = await api.getWatchlist(token);
      setData(list);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [token]);

  return { data, loading, error, refresh };
}

// =============================================
// useAlerts - price alerts
// =============================================
export function useAlerts() {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const alerts = await api.getAlerts(token);
      setData(alerts);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [token]);

  return { data, loading, error, refresh };
}

// =============================================
// useNotifications - notifications
// =============================================
export function useNotifications() {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const notifs = await api.getNotifications(token);
      setData(notifs);
      setUnreadCount(notifs.filter((n: any) => !n.is_read).length);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [token]);

  return { data, loading, error, refresh, unreadCount };
}

// =============================================
// useNews - crypto news
// =============================================
export function useNews() {
  const { token } = useAuth();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) { setLoading(false); return; }
    try {
      setLoading(true);
      setError(null);
      const news = await api.getNews(token);
      setData(news);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refresh();
  }, [token]);

  return { data, loading, error, refresh };
}
