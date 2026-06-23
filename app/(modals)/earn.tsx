import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, TrendingUp, Lock, Info } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const PLANS = [
  { id: 'btc', asset: 'BTC', name: 'Bitcoin', apy: '4.5%', color: '#f7931a', minDeposit: '0.001 BTC', lock: '30 days', earned: '$128.40' },
  { id: 'eth', asset: 'ETH', name: 'Ethereum', apy: '5.2%', color: '#627eea', minDeposit: '0.01 ETH', lock: '60 days', earned: '$89.20' },
  { id: 'sol', asset: 'SOL', name: 'Solana', apy: '7.8%', color: '#9945ff', minDeposit: '0.5 SOL', lock: '90 days', earned: '$245.60' },
  { id: 'usdc', asset: 'USDC', name: 'USD Coin', apy: '12%', color: '#2775ca', minDeposit: '100 USDC', lock: '30 days', earned: '$1,200.00' },
];

export default function EarnScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selected, setSelected] = useState<string | null>(null);
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 16 },
    summaryCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    summaryLabel: { color: colors.textSecondary, fontSize: 13 },
    summaryBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(63, 185, 80, 0.12)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
    summaryBadgeText: { color: colors.green, fontSize: 12, fontWeight: '700' },
    summaryAmount: { color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 8 },
    summarySub: { color: colors.muted, fontSize: 12, marginTop: 4 },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    planCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    planCardActive: { borderColor: 'rgba(252, 213, 53, 0.3)' },
    planTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    planIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    planAsset: { fontSize: 18, fontWeight: '800' },
    planInfo: { flex: 1 },
    planName: { color: colors.text, fontSize: 15, fontWeight: '700' },
    planMin: { color: colors.muted, fontSize: 12, marginTop: 2 },
    planApyWrap: { alignItems: 'flex-end' },
    planApy: { color: colors.green, fontSize: 20, fontWeight: '800' },
    planApyLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
    planBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    planDetail: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    planDetailText: { color: colors.textSecondary, fontSize: 12 },
    planEarned: { color: colors.accent, fontSize: 12, fontWeight: '600' },
    earnBtn: { backgroundColor: colors.border, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
    earnBtnActive: { backgroundColor: colors.accent },
    earnBtnText: { color: colors.text, fontSize: 14, fontWeight: '700' },
    earnBtnTextActive: { color: colors.bg },
    infoCard: { flexDirection: 'row', gap: 10, backgroundColor: 'rgba(252, 213, 53, 0.08)', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: 'rgba(252, 213, 53, 0.15)' },
    infoText: { flex: 1, color: colors.textSecondary, fontSize: 12, lineHeight: 18 },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Earn</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Summary */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Earned</Text>
              <View style={styles.summaryBadge}>
                <TrendingUp size={12} color={colors.green} />
                <Text style={styles.summaryBadgeText}>+18.4%</Text>
              </View>
            </View>
            <Text style={styles.summaryAmount}>$1,663.20</Text>
            <Text style={styles.summarySub}>Across 4 active plans</Text>
          </View>

          {/* Plans */}
          <Text style={styles.sectionTitle}>Available Plans</Text>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, selected === plan.id && styles.planCardActive]}
              onPress={() => setSelected(plan.id)}
              activeOpacity={0.7}
            >
              <View style={styles.planTop}>
                <View style={[styles.planIcon, { backgroundColor: `${plan.color}20` }]}>
                  <Text style={[styles.planAsset, { color: plan.color }]}>{plan.asset[0]}</Text>
                </View>
                <View style={styles.planInfo}>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planMin}>Min: {plan.minDeposit}</Text>
                </View>
                <View style={styles.planApyWrap}>
                  <Text style={styles.planApy}>{plan.apy}</Text>
                  <Text style={styles.planApyLabel}>APY</Text>
                </View>
              </View>
              <View style={styles.planBottom}>
                <View style={styles.planDetail}>
                  <Lock size={12} color={colors.accent} />
                  <Text style={styles.planDetailText}>{plan.lock}</Text>
                </View>
                <Text style={styles.planEarned}>Earned: {plan.earned}</Text>
              </View>
              <TouchableOpacity
                style={[styles.earnBtn, selected === plan.id && styles.earnBtnActive]}
                onPress={() => setModal({ title: 'Earn Now', message: `Stake in ${plan.name} plan at ${plan.apy} APY?`, type: 'warning' })}
              >
                <Text style={[styles.earnBtnText, selected === plan.id && styles.earnBtnTextActive]}>Earn Now</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}

          {/* Info */}
          <View style={styles.infoCard}>
            <Info size={16} color={colors.accent} />
            <Text style={styles.infoText}>APY rates are variable and subject to change. Early withdrawal may incur penalties.</Text>
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
