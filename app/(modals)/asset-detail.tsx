import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, RefreshCw, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react-native';
import { useTheme } from '../../components/theme';

export default function AssetDetailScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{
    symbol?: string;
    name?: string;
    price?: string;
    change?: string;
    balance?: string;
    value?: string;
  }>();

  const symbol = params.symbol || 'BTC';
  const name = params.name || 'Bitcoin';
  const price = params.price || '$67,420.00';
  const change = params.change || '+2.4%';
  const balance = params.balance || '0.5432';
  const value = params.value || '$36,619.50';
  const isPositive = change?.startsWith('+');

  const chartPoints = [40, 45, 38, 52, 48, 55, 50, 60, 58, 65, 62, 70, 68, 72, 75, 73, 78, 80, 76, 82];

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    moreBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    scroll: { gap: 16 },
    priceSection: { alignItems: 'center', gap: 6 },
    price: { color: colors.text, fontSize: 36, fontWeight: '800' },
    changeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    change: { fontSize: 16, fontWeight: '700' },
    changeLabel: { color: colors.muted, fontSize: 13, marginLeft: 4 },
    chartCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border },
    chartBars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 120, gap: 4 },
    bar: { flex: 1, backgroundColor: colors.border, borderRadius: 3, minHeight: 4 },
    barLatest: { backgroundColor: colors.green },
    chartTimeRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 16 },
    timeBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
    timeBtnActive: { backgroundColor: colors.border },
    timeText: { color: colors.muted, fontSize: 12, fontWeight: '600' },
    timeTextActive: { color: colors.text },
    balanceCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border, alignItems: 'center', gap: 4 },
    balLabel: { color: colors.textSecondary, fontSize: 13 },
    balValue: { color: colors.text, fontSize: 24, fontWeight: '800' },
    balUsd: { color: colors.muted, fontSize: 14 },
    actionsRow: { flexDirection: 'row', gap: 10 },
    actionBtn: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 16, alignItems: 'center', gap: 8, borderWidth: 1, borderColor: colors.border },
    actionIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    actionText: { color: colors.text, fontSize: 13, fontWeight: '600' },
    statsCard: { backgroundColor: colors.card, borderRadius: 16, padding: 4, borderWidth: 1, borderColor: colors.border },
    statsTitle: { color: colors.text, fontSize: 15, fontWeight: '700', padding: 16, paddingBottom: 8 },
    statRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 16 },
    statSep: { borderBottomWidth: 1, borderBottomColor: colors.border },
    statLabel: { color: colors.textSecondary, fontSize: 13 },
    statValue: { color: colors.text, fontSize: 13, fontWeight: '600' },
    recentCard: { backgroundColor: colors.card, borderRadius: 16, padding: 4, borderWidth: 1, borderColor: colors.border },
    recentTitle: { color: colors.text, fontSize: 15, fontWeight: '700', padding: 16, paddingBottom: 8 },
    txRow: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingHorizontal: 16, gap: 12 },
    txIcon: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    txInfo: { flex: 1 },
    txType: { color: colors.text, fontSize: 13, fontWeight: '600' },
    txTime: { color: colors.muted, fontSize: 11, marginTop: 2 },
    txRight: { alignItems: 'flex-end' },
    txAmount: { color: colors.text, fontSize: 13, fontWeight: '600' },
    txValue: { color: colors.muted, fontSize: 11, marginTop: 2 },
  });

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={s.title}>{name}</Text>
          <TouchableOpacity style={s.moreBtn}>
            <MoreHorizontal size={18} color={colors.iconSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
          {/* Price */}
          <View style={s.priceSection}>
            <Text style={s.price}>{price}</Text>
            <View style={s.changeRow}>
              {isPositive ? <TrendingUp size={14} color={colors.green} /> : <TrendingDown size={14} color={colors.red} />}
              <Text style={[s.change, { color: isPositive ? colors.green : colors.red }]}>{change}</Text>
              <Text style={s.changeLabel}>24h</Text>
            </View>
          </View>

          {/* Chart */}
          <View style={s.chartCard}>
            <View style={s.chartBars}>
              {chartPoints.map((h, i) => (
                <View key={i} style={[s.bar, { height: `${h}%` }, i === chartPoints.length - 1 && s.barLatest]} />
              ))}
            </View>
            <View style={s.chartTimeRow}>
              {['1H', '1D', '1W', '1M', '1Y'].map((t, i) => (
                <TouchableOpacity key={t} style={[s.timeBtn, i === 1 && s.timeBtnActive]}>
                  <Text style={[s.timeText, i === 1 && s.timeTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Balance */}
          <View style={s.balanceCard}>
            <Text style={s.balLabel}>Your Balance</Text>
            <Text style={s.balValue}>{balance} {symbol}</Text>
            <Text style={s.balUsd}>≈ {value}</Text>
          </View>

          {/* Actions */}
          <View style={s.actionsRow}>
            <TouchableOpacity style={s.actionBtn} onPress={() => router.push('/(modals)/send')}>
              <View style={[s.actionIcon, { backgroundColor: 'rgba(248, 81, 73, 0.12)' }]}>
                <ArrowUpRight size={18} color={colors.red} />
              </View>
              <Text style={s.actionText}>Send</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.actionBtn} onPress={() => router.push('/(modals)/receive')}>
              <View style={[s.actionIcon, { backgroundColor: 'rgba(63, 185, 80, 0.12)' }]}>
                <ArrowDownLeft size={18} color={colors.green} />
              </View>
              <Text style={s.actionText}>Receive</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.actionBtn} onPress={() => router.push('/(modals)/swap')}>
              <View style={[s.actionIcon, { backgroundColor: 'rgba(88, 166, 255, 0.12)' }]}>
                <RefreshCw size={18} color={colors.blue} />
              </View>
              <Text style={s.actionText}>Swap</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={s.statsCard}>
            <Text style={s.statsTitle}>Market Stats</Text>
            {[
              { label: 'Market Cap', value: '$1.32T' },
              { label: '24h Volume', value: '$28.5B' },
              { label: 'Circulating Supply', value: '19.6M BTC' },
              { label: 'All-Time High', value: '$73,750.00' },
              { label: 'All-Time Low', value: '$3,850.00' },
            ].map((stat, i) => (
              <View key={i} style={[s.statRow, i < 4 && s.statSep]}>
                <Text style={s.statLabel}>{stat.label}</Text>
                <Text style={s.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>

          {/* Recent */}
          <View style={s.recentCard}>
            <Text style={s.recentTitle}>Recent Activity</Text>
            {[
              { type: 'buy', amount: '0.1 BTC', value: '$6,742', time: '2 days ago' },
              { type: 'receive', amount: '0.05 BTC', value: '$3,371', time: '5 days ago' },
              { type: 'buy', amount: '0.2 BTC', value: '$13,484', time: '1 week ago' },
            ].map((tx, i) => (
              <View key={i} style={[s.txRow, i < 2 && s.statSep]}>
                <View style={[s.txIcon, { backgroundColor: tx.type === 'buy' ? 'rgba(63, 185, 80, 0.12)' : 'rgba(88, 166, 255, 0.12)' }]}>
                  {tx.type === 'buy' ? <TrendingUp size={14} color={colors.green} /> : <ArrowDownLeft size={14} color={colors.blue} />}
                </View>
                <View style={s.txInfo}>
                  <Text style={s.txType}>{tx.type === 'buy' ? 'Bought' : 'Received'}</Text>
                  <Text style={s.txTime}>{tx.time}</Text>
                </View>
                <View style={s.txRight}>
                  <Text style={s.txAmount}>{tx.amount}</Text>
                  <Text style={s.txValue}>{tx.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
