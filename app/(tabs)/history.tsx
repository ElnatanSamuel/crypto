import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpRight, ArrowDownLeft, Repeat, ChevronDown, CheckCircle2, Clock, XCircle, Filter } from 'lucide-react-native';
import { MOCK_TRANSACTIONS } from '../../constants/data';
import { useTheme } from '../../components/theme';
import { useAuth } from '../../context/AuthContext';

type FilterType = 'all' | 'send' | 'receive' | 'swap';

interface TxItem {
  id: string;
  type: string;
  asset: string;
  amount: string;
  value: string;
  date: string;
  status: string;
  address?: string;
}

export default function HistoryScreen() {
  const { colors } = useTheme();
  const { token } = useAuth();
  const [filter, setFilter] = useState<FilterType>('all');
  const [showFilter, setShowFilter] = useState(false);
  const [transactions, setTransactions] = useState<TxItem[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchTransactions = useCallback(async () => {
    if (!token) {
      setTransactions(MOCK_TRANSACTIONS);
      return;
    }
    try {
      const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
      const res = await fetch(`${API_URL}/api/transactions?limit=50`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) {
          setTransactions(data.map((tx: any) => ({
            id: tx.id,
            type: tx.type,
            asset: tx.symbol,
            amount: `${tx.amount > 0 ? '+' : ''}${tx.amount}`,
            value: `$${tx.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
            date: new Date(tx.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            status: tx.status,
            address: tx.address || undefined,
          })));
        } else {
          setTransactions(MOCK_TRANSACTIONS);
        }
      } else {
        setTransactions(MOCK_TRANSACTIONS);
      }
    } catch {
      setTransactions(MOCK_TRANSACTIONS);
    }
  }, [token]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTransactions();
    setRefreshing(false);
  }, []);

  const filtered = filter === 'all' ? transactions : transactions.filter(tx => tx.type === filter);

  const statusIcon = (s: string) => {
    if (s === 'completed') return <CheckCircle2 size={13} color={colors.green} />;
    if (s === 'pending') return <Clock size={13} color={colors.accent} />;
    return <XCircle size={13} color={colors.red} />;
  };

  const typeIcon = (t: string) => {
    if (t === 'send') return <ArrowUpRight size={16} color={colors.red} />;
    if (t === 'receive') return <ArrowDownLeft size={16} color={colors.green} />;
    return <Repeat size={16} color={colors.blue} />;
  };

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Sent', value: 'send' },
    { label: 'Received', value: 'receive' },
    { label: 'Swapped', value: 'swap' },
  ];

  const renderItem = ({ item }: { item: TxItem }) => (
    <TouchableOpacity style={styles.txRow} activeOpacity={0.7}>
      <View style={[styles.txIcon, { backgroundColor: item.type === 'receive' ? colors.green + '1a' : item.type === 'send' ? colors.red + '1a' : colors.blue + '1a' }]}>
        {typeIcon(item.type)}
      </View>
      <View style={styles.txInfo}>
        <View style={styles.txTop}>
          <Text style={[styles.txType, { color: colors.text }]}>{item.type === 'swap' ? `Swap to ${item.asset}` : `${item.type === 'receive' ? 'Received' : 'Sent'} ${item.asset}`}</Text>
          <Text style={[styles.txAmount, { color: item.type === 'receive' ? colors.green : colors.text }]}>{item.amount}</Text>
        </View>
        <View style={styles.txBottom}>
          <View style={styles.txMeta}>
            {statusIcon(item.status)}
            <Text style={[styles.txDate, { color: colors.muted }]}>{item.date}</Text>
          </View>
          <Text style={[styles.txValue, { color: colors.muted }]}>{item.value}</Text>
        </View>
        {item.address && <Text style={[styles.txAddr, { color: colors.muted }]}>{item.address}</Text>}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>History</Text>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.7} onPress={() => setShowFilter(!showFilter)}>
            <Filter size={14} color={colors.accent} />
            <Text style={[styles.filterText, { color: colors.accent }]}>{filters.find(f => f.value === filter)?.label}</Text>
            <ChevronDown size={14} color={colors.accent} />
          </TouchableOpacity>
        </View>

        {showFilter && (
          <View style={[styles.dropdown, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {filters.map((f) => (
              <TouchableOpacity key={f.value} style={[styles.dropdownItem, filter === f.value && { backgroundColor: colors.border }]} onPress={() => { setFilter(f.value); setShowFilter(false); }}>
                <Text style={[styles.dropdownText, { color: colors.textSecondary }, filter === f.value && { color: colors.accent, fontWeight: '700' }]}>{f.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.summaryLabel, { color: colors.muted }]}>Today</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>{transactions.filter(tx => tx.date.includes('Today')).length || 2}</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.summaryLabel, { color: colors.muted }]}>Week</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>{transactions.length || 8}</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.summaryLabel, { color: colors.muted }]}>Total</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>{transactions.length || 142}</Text>
          </View>
        </View>

        <Text style={[styles.listTitle, { color: colors.text }]}>Recent Activity</Text>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={[styles.sep, { backgroundColor: colors.card }]} />}
          scrollEnabled={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800' },
  filterBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 12, borderWidth: 1,
  },
  filterText: { fontSize: 13, fontWeight: '600' },
  dropdown: {
    borderRadius: 14, padding: 8, marginBottom: 16, gap: 2,
    borderWidth: 1,
  },
  dropdownItem: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10 },
  dropdownText: { fontSize: 14, fontWeight: '500' },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  summaryCard: {
    flex: 1, borderRadius: 14, padding: 16,
    alignItems: 'center', borderWidth: 1,
  },
  summaryLabel: { fontSize: 11, fontWeight: '600', fontFamily: 'monospace', textTransform: 'uppercase' },
  summaryValue: { fontSize: 24, fontWeight: '800', marginTop: 6 },
  listTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  listContent: { gap: 0 },
  txRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, gap: 14 },
  txIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  txInfo: { flex: 1, gap: 5 },
  txTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txType: { fontSize: 14, fontWeight: '600' },
  txAmount: { fontSize: 14, fontWeight: '700' },
  txBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txMeta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  txDate: { fontSize: 12 },
  txValue: { fontSize: 12 },
  txAddr: { fontSize: 11, fontFamily: 'monospace', marginTop: 2 },
  sep: { height: 1 },
});
