import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_KEY');
  process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Verify a JWT token and return the user
export async function verifyToken(token: string) {
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user;
}

// Profile operations
export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, updates: Record<string, any>) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Holdings operations
export async function getHoldings(userId: string) {
  const { data, error } = await supabase
    .from('holdings')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function upsertHolding(userId: string, holding: {
  coin_id: string;
  symbol: string;
  name: string;
  amount: number;
  avg_buy_price: number;
}) {
  const { data, error } = await supabase
    .from('holdings')
    .upsert({ ...holding, user_id: userId }, { onConflict: 'user_id,coin_id' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteHolding(userId: string, coinId: string) {
  const { error } = await supabase
    .from('holdings')
    .delete()
    .eq('user_id', userId)
    .eq('coin_id', coinId);
  if (error) throw error;
}

// Transaction operations
export async function getTransactions(userId: string, limit = 50, offset = 0) {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;
  return data;
}

export async function createTransaction(userId: string, tx: {
  type: string;
  coin_id: string;
  symbol: string;
  amount: number;
  price: number;
  value: number;
  from_coin?: string;
  to_coin?: string;
  from_amount?: number;
  to_amount?: number;
  address?: string;
  status?: string;
}) {
  const { data, error } = await supabase
    .from('transactions')
    .insert({ ...tx, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Watchlist operations
export async function getWatchlist(userId: string) {
  const { data, error } = await supabase
    .from('watchlist')
    .select('*')
    .eq('user_id', userId)
    .order('added_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function addToWatchlist(userId: string, coin: {
  coin_id: string;
  symbol: string;
  name: string;
}) {
  const { data, error } = await supabase
    .from('watchlist')
    .upsert({ ...coin, user_id: userId }, { onConflict: 'user_id,coin_id' })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function removeFromWatchlist(userId: string, coinId: string) {
  const { error } = await supabase
    .from('watchlist')
    .delete()
    .eq('user_id', userId)
    .eq('coin_id', coinId);
  if (error) throw error;
}

// Price Alerts
export async function getAlerts(userId: string) {
  const { data, error } = await supabase
    .from('price_alerts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createAlert(userId: string, alert: {
  coin_id: string;
  symbol: string;
  target_price: number;
  direction: string;
}) {
  const { data, error } = await supabase
    .from('price_alerts')
    .insert({ ...alert, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteAlert(userId: string, alertId: string) {
  const { error } = await supabase
    .from('price_alerts')
    .delete()
    .eq('id', alertId)
    .eq('user_id', userId);
  if (error) throw error;
}

export async function getActiveAlerts() {
  const { data, error } = await supabase
    .from('price_alerts')
    .select('*')
    .eq('is_active', true);
  if (error) throw error;
  return data;
}

export async function markAlertTriggered(alertId: string) {
  const { error } = await supabase
    .from('price_alerts')
    .update({ is_active: false, triggered_at: new Date().toISOString() })
    .eq('id', alertId);
  if (error) throw error;
}

// Recurring Buys
export async function getRecurringBuys(userId: string) {
  const { data, error } = await supabase
    .from('recurring_buys')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createRecurringBuy(userId: string, buy: {
  coin_id: string;
  symbol: string;
  amount: number;
  frequency: string;
  next_buy_date: string;
}) {
  const { data, error } = await supabase
    .from('recurring_buys')
    .insert({ ...buy, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateRecurringBuy(userId: string, buyId: string, updates: Record<string, any>) {
  const { data, error } = await supabase
    .from('recurring_buys')
    .update(updates)
    .eq('id', buyId)
    .eq('user_id', userId)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteRecurringBuy(userId: string, buyId: string) {
  const { error } = await supabase
    .from('recurring_buys')
    .delete()
    .eq('id', buyId)
    .eq('user_id', userId);
  if (error) throw error;
}

// Notifications
export async function getNotifications(userId: string, limit = 50) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function markNotificationRead(userId: string, notifId: string) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notifId)
    .eq('user_id', userId);
  if (error) throw error;
}

export async function markAllNotificationsRead(userId: string) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', userId)
    .eq('is_read', false);
  if (error) throw error;
}

export async function createNotification(userId: string, notif: {
  title: string;
  message: string;
  type?: string;
  data?: any;
}) {
  const { data, error } = await supabase
    .from('notifications')
    .insert({ ...notif, user_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}
