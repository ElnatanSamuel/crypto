import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Gift, Trophy, Users, Star, CheckCircle2 } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const REWARDS = [
  { id: '1', title: 'Welcome Bonus', desc: 'Complete account setup and make your first deposit', amount: '$10', icon: Gift, color: '#a855f7', claimed: false },
  { id: '2', title: 'Trading Volume', desc: 'Trade over $1,000 in a single day', amount: '$25', icon: Trophy, color: '#a855f7', claimed: false },
  { id: '3', title: 'Referral Reward', desc: 'Refer a friend who completes KYC', amount: '$15', icon: Users, color: '#58a6ff', claimed: true },
];

export default function RewardsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 16 },
    totalCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalLabel: { color: colors.textSecondary, fontSize: 13 },
    totalAmount: { color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 8, marginBottom: 4 },
    totalSub: { color: colors.muted, fontSize: 12 },
    totalPending: { color: colors.accent, fontSize: 12, fontWeight: '600' },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    rewardCard: { backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    rewardCardClaimed: { opacity: 0.6 },
    rewardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    rewardIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    rewardInfo: { flex: 1 },
    rewardTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
    rewardDesc: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    rewardAmount: { color: colors.green, fontSize: 18, fontWeight: '800' },
    rewardAmountClaimed: { color: colors.muted },
    claimBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
    claimBtnDone: { backgroundColor: colors.border },
    claimBtnText: { color: colors.bg, fontSize: 14, fontWeight: '700' },
    claimBtnTextDone: { color: colors.green, fontSize: 13, fontWeight: '600' },
    leaderboardCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    leaderboardTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    lbRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
    lbRowYou: { backgroundColor: 'rgba(88, 166, 255, 0.08)', borderRadius: 8, paddingHorizontal: 8, marginHorizontal: -8 },
    lbRank: { fontSize: 14, fontWeight: '800', width: 30 },
    lbName: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '600' },
    lbNameYou: { color: colors.blue },
    lbPts: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Rewards</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Total */}
          <View style={styles.totalCard}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Earned</Text>
              <Star size={14} color={colors.accent} />
            </View>
            <Text style={styles.totalAmount}>$50.00</Text>
            <View style={styles.totalRow}>
              <Text style={styles.totalSub}>3 rewards earned</Text>
              <Text style={styles.totalPending}>1 pending</Text>
            </View>
          </View>

          {/* Rewards */}
          <Text style={styles.sectionTitle}>Available Rewards</Text>
          {REWARDS.map((reward) => {
            const Icon = reward.icon;
            return (
              <View key={reward.id} style={[styles.rewardCard, reward.claimed && styles.rewardCardClaimed]}>
                <View style={styles.rewardTop}>
                  <View style={[styles.rewardIcon, { backgroundColor: `${reward.color}20` }]}>
                    <Icon size={20} color={reward.color} />
                  </View>
                  <View style={styles.rewardInfo}>
                    <Text style={styles.rewardTitle}>{reward.title}</Text>
                    <Text style={styles.rewardDesc}>{reward.desc}</Text>
                  </View>
                  <Text style={[styles.rewardAmount, reward.claimed && styles.rewardAmountClaimed]}>{reward.amount}</Text>
                </View>
                <TouchableOpacity
                  style={[styles.claimBtn, reward.claimed && styles.claimBtnDone]}
                  onPress={() => {
                    if (!reward.claimed) {
                      setModal({ title: 'Claim Reward', message: `Claim ${reward.amount} reward?`, type: 'warning' });
                    }
                  }}
                  disabled={reward.claimed}
                >
                  {reward.claimed ? (
                    <>
                      <CheckCircle2 size={14} color={colors.green} />
                      <Text style={styles.claimBtnTextDone}>Claimed</Text>
                    </>
                  ) : (
                    <Text style={styles.claimBtnText}>Claim Now</Text>
                  )}
                </TouchableOpacity>
              </View>
            );
          })}

          {/* Leaderboard */}
          <View style={styles.leaderboardCard}>
            <Text style={styles.leaderboardTitle}>Leaderboard</Text>
            {[
              { rank: 1, name: 'CryptoKing', pts: '2,450', color: colors.accent },
              { rank: 2, name: 'HODLer', pts: '2,120', color: '#c9d1d9' },
              { rank: 3, name: 'You', pts: '1,890', color: colors.blue },
            ].map((user) => (
              <View key={user.rank} style={[styles.lbRow, user.name === 'You' && styles.lbRowYou]}>
                <Text style={[styles.lbRank, { color: user.color }]}>#{user.rank}</Text>
                <Text style={[styles.lbName, user.name === 'You' && styles.lbNameYou]}>{user.name}</Text>
                <Text style={styles.lbPts}>{user.pts} pts</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
