import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, CreditCard, Building2, Smartphone, Shield, Lock } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const PRESETS = [25, 50, 100, 250, 500, 1000];

export default function BuyScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('card');
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const METHODS = [
    { id: 'card', name: 'Credit/Debit Card', desc: 'Instant • 2.5% fee', icon: CreditCard, color: colors.accent },
    { id: 'bank', name: 'Bank Transfer', desc: '1-3 days • 0.5% fee', icon: Building2, color: colors.green },
    { id: 'apple', name: 'Apple Pay', desc: 'Instant • 2.5% fee', icon: Smartphone, color: colors.orange },
  ];

  const handleBuy = () => {
    if (!amount) {
      setModal({ title: 'Error', message: 'Enter an amount', type: 'error' });
      return;
    }
    setModal({
      title: 'Buy Crypto',
      message: `Buy $${amount} with ${METHODS.find(m => m.id === method)?.name}?`,
      type: 'warning',
    });
  };

  const handleConfirm = () => {
    setModal(null);
    setModal({ title: 'Success', message: 'Purchase initiated', type: 'success' });
    setTimeout(() => { setModal(null); router.back(); }, 1500);
  };

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 16 },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border },
    label: { color: colors.textSecondary, fontSize: 13, fontWeight: '600', marginBottom: 8 },
    amountWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    dollar: { color: colors.text, fontSize: 28, fontWeight: '800' },
    amountInput: { flex: 1, color: colors.text, fontSize: 32, fontWeight: '800' },
    presetRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
    presetBtn: { flex: 1, backgroundColor: colors.border, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
    presetBtnActive: { backgroundColor: 'rgba(252, 213, 53, 0.15)', borderWidth: 1, borderColor: colors.accent },
    presetText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
    presetTextActive: { color: colors.accent },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
    methodCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border },
    methodCardActive: { borderColor: 'rgba(252, 213, 53, 0.3)' },
    methodIcon: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    methodInfo: { flex: 1 },
    methodName: { color: colors.text, fontSize: 14, fontWeight: '600' },
    methodDesc: { color: colors.muted, fontSize: 12, marginTop: 2 },
    radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    radioActive: { borderColor: colors.accent },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent },
    summaryCard: { backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
    summaryLabel: { color: colors.textSecondary, fontSize: 13 },
    summaryValue: { color: colors.text, fontSize: 14, fontWeight: '700' },
    summaryFee: { color: colors.textSecondary, fontSize: 14 },
    summaryReceive: { color: colors.green, fontSize: 14, fontWeight: '700' },
    summarySep: { height: 1, backgroundColor: colors.border },
    buyBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
    buyBtnDis: { opacity: 0.4 },
    buyBtnText: { color: colors.bg, fontSize: 16, fontWeight: '700' },
    trustRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
    trustText: { color: colors.muted, fontSize: 11 },
  });

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={s.title}>Buy Crypto</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
          {/* Amount */}
          <View style={s.card}>
            <Text style={s.label}>Amount (USD)</Text>
            <View style={s.amountWrap}>
              <Text style={s.dollar}>$</Text>
              <TextInput style={s.amountInput} placeholder="0.00" placeholderTextColor={colors.muted} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
            </View>
            <View style={s.presetRow}>
              {PRESETS.map((p) => (
                <TouchableOpacity key={p} style={[s.presetBtn, amount === String(p) && s.presetBtnActive]} onPress={() => setAmount(String(p))}>
                  <Text style={[s.presetText, amount === String(p) && s.presetTextActive]}>${p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Payment Method */}
          <Text style={s.sectionTitle}>Payment Method</Text>
          {METHODS.map((m) => {
            const Icon = m.icon;
            return (
              <TouchableOpacity key={m.id} style={[s.methodCard, method === m.id && s.methodCardActive]} onPress={() => setMethod(m.id)}>
                <View style={[s.methodIcon, { backgroundColor: `${m.color}20` }]}>
                  <Icon size={18} color={m.color} />
                </View>
                <View style={s.methodInfo}>
                  <Text style={s.methodName}>{m.name}</Text>
                  <Text style={s.methodDesc}>{m.desc}</Text>
                </View>
                <View style={[s.radio, method === m.id && s.radioActive]}>
                  {method === m.id && <View style={s.radioInner} />}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Summary */}
          {amount && (
            <View style={s.summaryCard}>
              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>You Pay</Text>
                <Text style={s.summaryValue}>${amount}</Text>
              </View>
              <View style={s.summarySep} />
              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>Fee</Text>
                <Text style={s.summaryFee}>${(parseFloat(amount) * (method === 'bank' ? 0.005 : 0.025)).toFixed(2)}</Text>
              </View>
              <View style={s.summarySep} />
              <View style={s.summaryRow}>
                <Text style={s.summaryLabel}>You Receive</Text>
                <Text style={s.summaryReceive}>~${(parseFloat(amount) * 0.975).toFixed(2)} USD</Text>
              </View>
            </View>
          )}

          <TouchableOpacity style={[s.buyBtn, !amount && s.buyBtnDis]} onPress={handleBuy} disabled={!amount}>
            <Lock size={16} color={colors.bg} />
            <Text style={s.buyBtnText}>Buy Now</Text>
          </TouchableOpacity>

          <View style={s.trustRow}>
            <Shield size={12} color={colors.accent} />
            <Text style={s.trustText}>Secured by 256-bit SSL encryption</Text>
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={modal?.title === 'Buy Crypto' ? handleConfirm : () => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
