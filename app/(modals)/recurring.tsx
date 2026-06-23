import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus, Pause, Play, Trash2, Repeat, Calendar } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const RECURRING_BUYS = [
  { id: '1', asset: 'BTC', amount: '$50', freq: 'Weekly', next: 'Jun 23, 2026', status: 'active', color: '#f7931a' },
  { id: '2', asset: 'ETH', amount: '$100', freq: 'Monthly', next: 'Jul 1, 2026', status: 'active', color: '#627eea' },
  { id: '3', asset: 'SOL', amount: '$25', freq: 'Daily', next: 'Jun 22, 2026', status: 'paused', color: '#9945ff' },
];

export default function RecurringScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [showCreate, setShowCreate] = useState(false);
  const [freq, setFreq] = useState('Weekly');
  const [selectedAsset, setSelectedAsset] = useState('BTC');
  const frequencies = ['Daily', 'Weekly', 'Monthly'];
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const handleCreate = () => {
    setShowCreate(false);
    setModal({ title: 'Created', message: `Recurring buy set: $50 ${freq}`, type: 'success' });
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    addBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
    scroll: { gap: 16 },
    summaryCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    summaryLabel: { color: colors.textSecondary, fontSize: 13 },
    summaryAmount: { color: colors.text, fontSize: 32, fontWeight: '800', marginTop: 8 },
    summarySub: { color: colors.muted, fontSize: 12, marginTop: 4 },
    createCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(252, 213, 53, 0.2)', gap: 16 },
    createTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    inputGroup: { gap: 8 },
    inputLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
    assetRow: { flexDirection: 'row', gap: 8 },
    assetBtn: { backgroundColor: colors.border, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 8 },
    assetBtnActive: { backgroundColor: colors.accent },
    assetBtnText: { color: colors.text, fontSize: 13, fontWeight: '600' },
    assetBtnTextActive: { color: colors.bg },
    amountInput: { backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 12 },
    amountText: { color: colors.text, fontSize: 16, fontWeight: '700' },
    freqRow: { flexDirection: 'row', gap: 8 },
    freqBtn: { flex: 1, backgroundColor: colors.border, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
    freqBtnActive: { backgroundColor: colors.accent },
    freqBtnText: { color: colors.text, fontSize: 13, fontWeight: '600' },
    freqBtnTextActive: { color: colors.bg },
    createSubmitBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
    createSubmitText: { color: colors.bg, fontSize: 14, fontWeight: '700' },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    buyCard: { backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    buyCardPaused: { opacity: 0.6 },
    buyTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    buyIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    buyAsset: { fontSize: 18, fontWeight: '800' },
    buyInfo: { flex: 1 },
    buyTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
    buyFreq: { color: colors.muted, fontSize: 12, marginTop: 2 },
    buyStatusWrap: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    buyStatusDot: { width: 6, height: 6, borderRadius: 3 },
    dotActive: { backgroundColor: colors.green },
    dotPaused: { backgroundColor: colors.textSecondary },
    buyStatus: { color: colors.textSecondary, fontSize: 11, fontWeight: '600' },
    buyBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    buyDetail: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    buyDetailText: { color: colors.muted, fontSize: 12 },
    buyActions: { flexDirection: 'row', gap: 8 },
    buyActionBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Recurring Buys</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowCreate(!showCreate)}>
            <Plus size={18} color={colors.bg} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Summary */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Monthly Total</Text>
              <Repeat size={14} color={colors.accent} />
            </View>
            <Text style={styles.summaryAmount}>$675.00</Text>
            <Text style={styles.summarySub}>3 active recurring buys</Text>
          </View>

          {/* Create New */}
          {showCreate && (
            <View style={styles.createCard}>
              <Text style={styles.createTitle}>Create New</Text>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Asset</Text>
                <View style={styles.assetRow}>
                  {['BTC', 'ETH', 'SOL', 'USDC'].map((a) => (
                    <TouchableOpacity key={a} style={[styles.assetBtn, selectedAsset === a && styles.assetBtnActive]} onPress={() => setSelectedAsset(a)}>
                      <Text style={[styles.assetBtnText, selectedAsset === a && styles.assetBtnTextActive]}>{a}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Amount</Text>
                <TouchableOpacity style={styles.amountInput} onPress={() => {}}>
                  <Text style={styles.amountText}>$50</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Frequency</Text>
                <View style={styles.freqRow}>
                  {frequencies.map((f) => (
                    <TouchableOpacity
                      key={f}
                      style={[styles.freqBtn, freq === f && styles.freqBtnActive]}
                      onPress={() => setFreq(f)}
                    >
                      <Text style={[styles.freqBtnText, freq === f && styles.freqBtnTextActive]}>{f}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
              <TouchableOpacity style={styles.createSubmitBtn} onPress={handleCreate}>
                <Text style={styles.createSubmitText}>Create Recurring Buy</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Active */}
          <Text style={styles.sectionTitle}>Active Buys</Text>
          {RECURRING_BUYS.map((buy) => (
            <View key={buy.id} style={[styles.buyCard, buy.status === 'paused' && styles.buyCardPaused]}>
              <View style={styles.buyTop}>
                <View style={[styles.buyIcon, { backgroundColor: `${buy.color}20` }]}>
                  <Text style={[styles.buyAsset, { color: buy.color }]}>{buy.asset[0]}</Text>
                </View>
                <View style={styles.buyInfo}>
                  <Text style={styles.buyTitle}>{buy.asset} - {buy.amount}</Text>
                  <Text style={styles.buyFreq}>{buy.freq}</Text>
                </View>
                <View style={styles.buyStatusWrap}>
                  <View style={[styles.buyStatusDot, buy.status === 'active' ? styles.dotActive : styles.dotPaused]} />
                  <Text style={styles.buyStatus}>{buy.status === 'active' ? 'Active' : 'Paused'}</Text>
                </View>
              </View>
              <View style={styles.buyBottom}>
                <View style={styles.buyDetail}>
                  <Calendar size={12} color={colors.iconMuted} />
                  <Text style={styles.buyDetailText}>Next: {buy.next}</Text>
                </View>
                <View style={styles.buyActions}>
                  <TouchableOpacity style={styles.buyActionBtn} onPress={() => setModal({ title: buy.status === 'active' ? 'Pause' : 'Resume', message: `${buy.freq} buy ${buy.status === 'active' ? 'paused' : 'resumed'}` })}>
                    {buy.status === 'active' ? <Pause size={14} color={colors.iconSecondary} /> : <Play size={14} color={colors.iconSecondary} />}
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.buyActionBtn} onPress={() => setModal({ title: 'Delete', message: 'Remove this recurring buy?', type: 'warning' })}>
                    <Trash2 size={14} color={colors.red} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
