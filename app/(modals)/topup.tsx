import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Smartphone } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const AMOUNTS = [5, 10, 25, 50];
const CARRIERS = [
  { name: 'T-Mobile', color: '#e20074' },
  { name: 'AT&T', color: '#00a8e0' },
  { name: 'Verizon', color: '#cd040b' },
  { name: 'Sprint', color: '#ffe600' },
];

export default function TopUpScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [phone, setPhone] = useState('');
  const [carrier, setCarrier] = useState('');
  const [amount, setAmount] = useState<number | null>(null);
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const handleTopUp = () => {
    if (!phone.trim()) return setModal({ title: 'Error', message: 'Enter phone number', type: 'error' });
    if (!carrier) return setModal({ title: 'Error', message: 'Select a carrier', type: 'error' });
    if (!amount) return setModal({ title: 'Error', message: 'Select an amount', type: 'error' });
    setModal({ title: 'Top Up', message: `$${amount} top up for ${phone} via ${carrier}?`, type: 'warning' });
  };

  const handleConfirm = () => {
    setModal(null);
    router.back();
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 16 },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border, gap: 12 },
    label: { color: colors.text, fontSize: 14, fontWeight: '700' },
    phoneWrap: { flexDirection: 'row', gap: 8 },
    countryCode: { backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, justifyContent: 'center' },
    countryText: { color: colors.text, fontSize: 15, fontWeight: '700' },
    phoneInput: { flex: 1, backgroundColor: colors.border, borderRadius: 10, color: colors.text, fontSize: 15, paddingHorizontal: 14, paddingVertical: 12 },
    carrierGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    carrierBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: 'transparent' },
    carrierBtnActive: { borderColor: colors.accent, backgroundColor: 'rgba(252, 213, 53, 0.08)' },
    carrierIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    carrierName: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
    carrierNameActive: { color: colors.text },
    amountGrid: { flexDirection: 'row', gap: 10 },
    amountBtn: { flex: 1, backgroundColor: colors.border, borderRadius: 10, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: 'transparent' },
    amountBtnActive: { borderColor: colors.accent, backgroundColor: 'rgba(252, 213, 53, 0.08)' },
    amountText: { color: colors.textSecondary, fontSize: 18, fontWeight: '700' },
    amountTextActive: { color: colors.accent },
    customWrap: { marginTop: 8 },
    customLabel: { color: colors.muted, fontSize: 12, marginBottom: 8 },
    customInput: { flexDirection: 'row', backgroundColor: colors.border, borderRadius: 10, overflow: 'hidden' },
    customDollar: { color: colors.textSecondary, fontSize: 15, fontWeight: '600', paddingHorizontal: 14, paddingVertical: 12 },
    customField: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 12, paddingHorizontal: 4 },
    summaryCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    summaryLabel: { color: colors.textSecondary, fontSize: 13 },
    summaryValue: { color: colors.text, fontSize: 14, fontWeight: '600' },
    summaryValueBold: { color: colors.accent, fontSize: 16, fontWeight: '800' },
    summarySep: { height: 1, backgroundColor: colors.border },
    topUpBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
    topUpBtnDisabled: { opacity: 0.4 },
    topUpText: { color: colors.bg, fontSize: 16, fontWeight: '700' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Mobile Top Up</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Phone Input */}
          <View style={styles.card}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.phoneWrap}>
              <View style={styles.countryCode}>
                <Text style={styles.countryText}>+1</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="(555) 123-4567"
                placeholderTextColor={colors.muted}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                maxLength={14}
              />
            </View>
          </View>

          {/* Carrier */}
          <View style={styles.card}>
            <Text style={styles.label}>Select Carrier</Text>
            <View style={styles.carrierGrid}>
              {CARRIERS.map((c) => (
                <TouchableOpacity
                  key={c.name}
                  style={[styles.carrierBtn, carrier === c.name && styles.carrierBtnActive]}
                  onPress={() => setCarrier(c.name)}
                >
                  <View style={[styles.carrierIcon, { backgroundColor: `${c.color}20` }]}>
                    <Smartphone size={16} color={c.color} />
                  </View>
                  <Text style={[styles.carrierName, carrier === c.name && styles.carrierNameActive]}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Amount */}
          <View style={styles.card}>
            <Text style={styles.label}>Select Amount</Text>
            <View style={styles.amountGrid}>
              {AMOUNTS.map((a) => (
                <TouchableOpacity
                  key={a}
                  style={[styles.amountBtn, amount === a && styles.amountBtnActive]}
                  onPress={() => setAmount(a)}
                >
                  <Text style={[styles.amountText, amount === a && styles.amountTextActive]}>${a}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.customWrap}>
              <Text style={styles.customLabel}>Or enter custom amount</Text>
              <View style={styles.customInput}>
                <Text style={styles.customDollar}>$</Text>
                <TextInput
                  style={styles.customField}
                  placeholder="0.00"
                  placeholderTextColor={colors.muted}
                  keyboardType="decimal-pad"
                  onChangeText={(v) => setAmount(parseFloat(v) || null)}
                />
              </View>
            </View>
          </View>

          {/* Summary */}
          {amount && phone && carrier && (
            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Phone</Text>
                <Text style={styles.summaryValue}>{phone}</Text>
              </View>
              <View style={styles.summarySep} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Carrier</Text>
                <Text style={styles.summaryValue}>{carrier}</Text>
              </View>
              <View style={styles.summarySep} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Amount</Text>
                <Text style={styles.summaryValueBold}>${amount}</Text>
              </View>
            </View>
          )}

          <TouchableOpacity style={[styles.topUpBtn, (!phone || !carrier || !amount) && styles.topUpBtnDisabled]} onPress={handleTopUp}>
            <Text style={styles.topUpText}>Top Up Now</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={modal?.title === 'Top Up' ? handleConfirm : () => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
