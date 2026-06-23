import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Lock, TrendingUp, Clock, Zap, Shield } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const STAKING_OPTIONS = [
  { id: '1', asset: 'ETH', name: 'Ethereum', apy: '5.2%', lock: '30 Days', minStake: '0.1 ETH', totalStaked: '$4,520', color: '#627eea', risk: 'Low' },
  { id: '2', asset: 'SOL', name: 'Solana', apy: '7.8%', lock: '60 Days', minStake: '5 SOL', totalStaked: '$2,890', color: '#9945ff', risk: 'Medium' },
  { id: '3', asset: 'DOT', name: 'Polkadot', apy: '11.5%', lock: '90 Days', minStake: '10 DOT', totalStaked: '$1,200', color: '#e6007a', risk: 'Medium' },
  { id: '4', asset: 'ADA', name: 'Cardano', apy: '6.3%', lock: '30 Days', minStake: '500 ADA', totalStaked: '$750', color: '#0033ad', risk: 'Low' },
  { id: '5', asset: 'AVAX', name: 'Avalanche', apy: '8.9%', lock: '60 Days', minStake: '2 AVAX', totalStaked: '$1,560', color: '#e84142', risk: 'Medium' },
];

export default function StakeScreen() {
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
    summaryCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border, gap: 8 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    summaryLabel: { color: colors.textSecondary, fontSize: 13 },
    summaryAmount: { color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 4 },
    summarySub: { color: colors.muted, fontSize: 12 },
    summaryEarnings: { color: colors.green, fontSize: 14, fontWeight: '700' },
    statsRow: { flexDirection: 'row', gap: 10 },
    statCard: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 14, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border },
    statValue: { color: colors.text, fontSize: 18, fontWeight: '800' },
    statLabel: { color: colors.muted, fontSize: 10, textAlign: 'center' },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    optionCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    optionCardActive: { borderColor: 'rgba(252, 213, 53, 0.3)' },
    optionTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    optionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    optionAsset: { fontSize: 20, fontWeight: '800' },
    optionInfo: { flex: 1 },
    optionName: { color: colors.text, fontSize: 15, fontWeight: '700' },
    optionMin: { color: colors.muted, fontSize: 12, marginTop: 2 },
    optionApyWrap: { alignItems: 'flex-end' },
    optionApy: { color: colors.green, fontSize: 20, fontWeight: '800' },
    optionApyLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
    optionMiddle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    optionDetail: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    optionDetailText: { color: colors.textSecondary, fontSize: 12 },
    riskBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
    riskLow: { backgroundColor: 'rgba(63, 185, 80, 0.12)' },
    riskMed: { backgroundColor: 'rgba(252, 213, 53, 0.12)' },
    riskText: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
    optionBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    optionStaked: { color: colors.muted, fontSize: 12 },
    stakeBtn: { backgroundColor: colors.border, borderRadius: 8, paddingHorizontal: 20, paddingVertical: 8 },
    stakeBtnActive: { backgroundColor: colors.accent },
    stakeBtnText: { color: colors.text, fontSize: 13, fontWeight: '700' },
    stakeBtnTextActive: { color: colors.bg },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Staking</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Summary */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Staked</Text>
              <Shield size={14} color={colors.accent} />
            </View>
            <Text style={styles.summaryAmount}>$10,920.00</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summarySub}>Estimated Annual Rewards</Text>
              <Text style={styles.summaryEarnings}>+$748.32</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Clock size={16} color={colors.accent} />
              <Text style={styles.statValue}>4</Text>
              <Text style={styles.statLabel}>Active Stakes</Text>
            </View>
            <View style={styles.statCard}>
              <TrendingUp size={16} color={colors.green} />
              <Text style={styles.statValue}>7.2%</Text>
              <Text style={styles.statLabel}>Avg APY</Text>
            </View>
            <View style={styles.statCard}>
              <Zap size={16} color={colors.blue} />
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Days Avg Lock</Text>
            </View>
          </View>

          {/* Options */}
          <Text style={styles.sectionTitle}>Available for Staking</Text>
          {STAKING_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={[styles.optionCard, selected === opt.id && styles.optionCardActive]}
              onPress={() => setSelected(opt.id)}
              activeOpacity={0.7}
            >
              <View style={styles.optionTop}>
                <View style={[styles.optionIcon, { backgroundColor: `${opt.color}20` }]}>
                  <Text style={[styles.optionAsset, { color: opt.color }]}>{opt.asset[0]}</Text>
                </View>
                <View style={styles.optionInfo}>
                  <Text style={styles.optionName}>{opt.name}</Text>
                  <Text style={styles.optionMin}>Min: {opt.minStake}</Text>
                </View>
                <View style={styles.optionApyWrap}>
                  <Text style={styles.optionApy}>{opt.apy}</Text>
                  <Text style={styles.optionApyLabel}>APY</Text>
                </View>
              </View>
              <View style={styles.optionMiddle}>
                <View style={styles.optionDetail}>
                  <Lock size={12} color={colors.accent} />
                  <Text style={styles.optionDetailText}>{opt.lock}</Text>
                </View>
                <View style={[styles.riskBadge, opt.risk === 'Low' ? styles.riskLow : styles.riskMed]}>
                  <Text style={styles.riskText}>{opt.risk} Risk</Text>
                </View>
              </View>
              <View style={styles.optionBottom}>
                <Text style={styles.optionStaked}>Currently staked: {opt.totalStaked}</Text>
                <TouchableOpacity
                  style={[styles.stakeBtn, selected === opt.id && styles.stakeBtnActive]}
                  onPress={() => setModal({ title: 'Stake', message: `Stake ${opt.name} at ${opt.apy} APY?`, type: 'warning' })}
                >
                  <Text style={[styles.stakeBtnText, selected === opt.id && styles.stakeBtnTextActive]}>Stake</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
