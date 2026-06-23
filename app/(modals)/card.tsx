import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CreditCard, Snowflake, Lock, Eye, EyeOff, Wifi } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

export default function CardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [frozen, setFrozen] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 20 },
    card: {
      backgroundColor: colors.card, borderRadius: 20, padding: 24, borderWidth: 1, borderColor: colors.border,
      overflow: 'hidden', position: 'relative',
    },
    cardFrozen: { borderColor: 'rgba(88, 166, 255, 0.3)' },
    cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    cardChip: {
      width: 36, height: 28, borderRadius: 6, backgroundColor: colors.accent, opacity: 0.8,
      justifyContent: 'center', gap: 3, padding: 5,
    },
    chipLine: { height: 2, backgroundColor: colors.bg, opacity: 0.3, borderRadius: 1 },
    chipLine2: { height: 2, backgroundColor: colors.bg, opacity: 0.3, borderRadius: 1, width: 24 },
    cardType: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    cardTypeText: { color: colors.textSecondary, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
    cardNumber: { color: colors.text, fontSize: 20, fontWeight: '600', letterSpacing: 3, marginBottom: 20 },
    cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
    cardLabel: { color: colors.muted, fontSize: 9, fontWeight: '600', letterSpacing: 0.5, marginBottom: 4 },
    cardValue: { color: colors.text, fontSize: 12, fontWeight: '600' },
    cvvRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    frozenOverlay: {
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(1, 4, 9, 0.85)',
      alignItems: 'center', justifyContent: 'center', gap: 8,
    },
    frozenText: { color: colors.blue, fontSize: 14, fontWeight: '700' },
    balanceCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border },
    balanceLabel: { color: colors.textSecondary, fontSize: 13 },
    balanceAmount: { color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 4 },
    balanceRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
    balanceSub: { color: colors.muted, fontSize: 12 },
    balanceSpent: { color: colors.red, fontSize: 12, fontWeight: '600' },
    actions: { flexDirection: 'row', gap: 10 },
    actionBtn: {
      flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 16, alignItems: 'center', gap: 8,
      borderWidth: 1, borderColor: colors.border,
    },
    actionBtnActive: { borderColor: 'rgba(88, 166, 255, 0.3)' },
    actionIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    actionText: { color: colors.text, fontSize: 11, fontWeight: '600', textAlign: 'center' },
    section: { gap: 10 },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    txRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
    txSep: { borderBottomWidth: 1, borderBottomColor: colors.border },
    txLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    txIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    txName: { color: colors.text, fontSize: 14, fontWeight: '600' },
    txTime: { color: colors.muted, fontSize: 11, marginTop: 2 },
    txAmount: { color: colors.red, fontSize: 14, fontWeight: '600' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Crypto Card</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Card */}
          <View style={[styles.card, frozen && styles.cardFrozen]}>
            <View style={styles.cardTop}>
              <View style={styles.cardChip}>
                <View style={styles.chipLine} />
                <View style={styles.chipLine2} />
              </View>
              <View style={styles.cardType}>
                <Wifi size={16} color={colors.iconSecondary} />
                <Text style={styles.cardTypeText}>DEBIT</Text>
              </View>
            </View>
            <Text style={styles.cardNumber}>•••• •••• •••• 4829</Text>
            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardLabel}>CARD HOLDER</Text>
                <Text style={styles.cardValue}>ALEX JOHNSON</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>EXPIRES</Text>
                <Text style={styles.cardValue}>09/28</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>CVV</Text>
                <View style={styles.cvvRow}>
                  <Text style={styles.cardValue}>{showCvv ? '***' : '•••'}</Text>
                  <TouchableOpacity onPress={() => setShowCvv(!showCvv)}>
                    {showCvv ? <EyeOff size={12} color={colors.iconMuted} /> : <Eye size={12} color={colors.iconMuted} />}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            {frozen && (
              <View style={styles.frozenOverlay}>
                <Snowflake size={24} color={colors.blue} />
                <Text style={styles.frozenText}>Card Frozen</Text>
              </View>
            )}
          </View>

          {/* Balance */}
          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balanceAmount}>$12,458.60</Text>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceSub}>Spent this month</Text>
              <Text style={styles.balanceSpent}>$3,241.40</Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, frozen && styles.actionBtnActive]}
              onPress={() => {
                setFrozen(!frozen);
                setModal({ title: frozen ? 'Card Unfrozen' : 'Card Frozen', message: frozen ? 'Your card is now active' : 'Your card has been frozen', type: 'success' });
              }}
            >
              <View style={[styles.actionIcon, { backgroundColor: frozen ? 'rgba(88, 166, 255, 0.12)' : 'rgba(248, 81, 73, 0.12)' }]}>
                <Snowflake size={18} color={colors.blue} />
              </View>
              <Text style={styles.actionText}>{frozen ? 'Unfreeze Card' : 'Freeze Card'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={() => setModal({ title: 'Change PIN', message: 'PIN change initiated' })}>
              <View style={styles.actionIcon}>
                <Lock size={18} color={colors.accent} />
              </View>
              <Text style={styles.actionText}>Change PIN</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn} onPress={() => setModal({ title: 'Card Details', message: 'Card: ****4829\nLimit: $25,000/mo' })}>
              <View style={styles.actionIcon}>
                <Eye size={18} color={colors.iconMuted} />
              </View>
              <Text style={styles.actionText}>View Details</Text>
            </TouchableOpacity>
          </View>

          {/* Recent */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            {[
              { name: 'Netflix', amount: '-$15.99', time: 'Today' },
              { name: 'Coinbase', amount: '-$100.00', time: 'Yesterday' },
              { name: 'Apple Store', amount: '-$299.00', time: '3 days ago' },
            ].map((tx, i) => (
              <View key={i} style={[styles.txRow, i < 2 && styles.txSep]}>
                <View style={styles.txLeft}>
                  <View style={styles.txIcon}>
                    <CreditCard size={14} color={colors.accent} />
                  </View>
                  <View>
                    <Text style={styles.txName}>{tx.name}</Text>
                    <Text style={styles.txTime}>{tx.time}</Text>
                  </View>
                </View>
                <Text style={styles.txAmount}>{tx.amount}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
