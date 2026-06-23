import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MOCK_ASSETS } from '../../constants/data';
import TokenSelector from '../../components/TokenSelector';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

export default function SendScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedAsset, setSelectedAsset] = useState(MOCK_ASSETS[1]);
  const [note, setNote] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSend = () => {
    if (!recipient || !amount) return;
    setShowConfirm(true);
  };

  return (
    <SafeAreaView style={[s.container, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[s.title, { color: colors.text }]}>Send</Text>

        <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.cardLabel, { color: colors.textSecondary }]}>Asset</Text>
          <TokenSelector
            selected={{ id: selectedAsset.id, symbol: selectedAsset.symbol, name: selectedAsset.name, color: selectedAsset.color, balance: String(selectedAsset.balance) }}
            options={MOCK_ASSETS.filter(a => a.balance > 0).map(a => ({ id: a.id, symbol: a.symbol, name: a.name, color: a.color, balance: String(a.balance) }))}
            onSelect={(t) => setSelectedAsset(MOCK_ASSETS.find(a => a.id === t.id) || MOCK_ASSETS[1])}
          />
        </View>

        <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.cardLabel, { color: colors.textSecondary }]}>Amount</Text>
          <View style={s.amountRow}>
            <TextInput style={[s.amountInput, { color: colors.text }]} placeholder="0.00" placeholderTextColor={colors.border} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
            <TouchableOpacity style={[s.maxBtn, { backgroundColor: colors.accent }]}>
              <Text style={[s.maxBtnText, { color: colors.bg }]}>MAX</Text>
            </TouchableOpacity>
          </View>
          <Text style={[s.usd, { color: colors.muted }]}>~ ${amount ? (parseFloat(amount) * selectedAsset.price).toFixed(2) : '0.00'} USD</Text>
        </View>

        <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.cardLabel, { color: colors.textSecondary }]}>Recipient</Text>
          <TextInput style={[s.input, { color: colors.text }]} placeholder="0x... or ENS" placeholderTextColor={colors.border} value={recipient} onChangeText={setRecipient} autoCapitalize="none" />
        </View>

        <View style={[s.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={s.infoRow}><Text style={[s.infoLabel, { color: colors.textSecondary }]}>Network</Text><Text style={[s.infoValue, { color: colors.text }]}>Ethereum</Text></View>
          <View style={[s.sep, { backgroundColor: colors.border }]} />
          <View style={s.infoRow}><Text style={[s.infoLabel, { color: colors.textSecondary }]}>Fee</Text><Text style={[s.infoValue, { color: colors.text }]}>~$2.45</Text></View>
          <View style={[s.sep, { backgroundColor: colors.border }]} />
          <View style={s.infoRow}><Text style={[s.infoLabel, { color: colors.textSecondary }]}>Arrival</Text><Text style={[s.infoValue, { color: colors.green }]}>~12 seconds</Text></View>
        </View>

        <TouchableOpacity style={[s.sendBtn, { backgroundColor: colors.accent }, (!recipient || !amount) && s.sendBtnDisabled]} activeOpacity={0.8} onPress={handleSend}>
          <Text style={[s.sendBtnText, { color: colors.bg }]}>Send {selectedAsset.symbol}</Text>
        </TouchableOpacity>
      </ScrollView>

      <ConfirmModal visible={showConfirm} onClose={() => setShowConfirm(false)} onConfirm={() => { setShowConfirm(false); setShowSuccess(true); }} title="Confirm Send" message={`Send ${amount} ${selectedAsset.symbol} to ${recipient}?`} confirmText="Send" type="warning" />
      <ConfirmModal visible={showSuccess} onClose={() => setShowSuccess(false)} onConfirm={() => { setShowSuccess(false); router.replace('/(tabs)'); }} title="Sent!" message="Transaction submitted successfully" confirmText="Done" type="success" />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 120, gap: 16 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 4 },
  card: { borderRadius: 16, padding: 18, borderWidth: 1, gap: 12 },
  cardLabel: { fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  amountRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  amountInput: { flex: 1, fontSize: 40, fontWeight: '800' },
  maxBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  maxBtnText: { fontSize: 13, fontWeight: '800' },
  usd: { fontSize: 14 },
  input: { fontSize: 16, paddingVertical: 4 },
  infoCard: { borderRadius: 16, padding: 18, borderWidth: 1 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  infoLabel: { fontSize: 14 },
  infoValue: { fontSize: 14, fontWeight: '600' },
  sep: { height: 1 },
  sendBtn: { paddingVertical: 18, borderRadius: 14, alignItems: 'center', marginTop: 8 },
  sendBtnDisabled: { opacity: 0.5 },
  sendBtnText: { fontSize: 17, fontWeight: '800' },
});
