import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Scan, FileText } from 'lucide-react-native';
import TokenSelector from '../../components/TokenSelector';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const TOKENS = [
  { id: 'btc', symbol: 'BTC', name: 'Bitcoin', color: '#f7931a', balance: '0.5432' },
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', color: '#627eea', balance: '8.2100' },
  { id: 'sol', symbol: 'SOL', name: 'Solana', color: '#9945ff', balance: '120.50' },
  { id: 'usdc', symbol: 'USDC', name: 'USD Coin', color: '#2775ca', balance: '12,458.00' },
];

export default function SendScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selectedToken, setSelectedToken] = useState(TOKENS[1]);
  const [amount, setAmount] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleSend = () => {
    if (!amount || !address) return;
    setConfirmVisible(true);
  };

  const confirmSend = () => {
    setConfirmVisible(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmVisible(true);
    }, 1500);
  };

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12, marginBottom: 12 },
    cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    label: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
    amountInput: { color: colors.text, fontSize: 32, fontWeight: '700' },
    balance: { color: colors.muted, fontSize: 12 },
    addressRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    addressInput: { flex: 1, color: colors.text, fontSize: 14, backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
    scanBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.border, borderWidth: 1, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center' },
    noteRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
    noteInput: { flex: 1, color: colors.text, fontSize: 14 },
    networkCard: { backgroundColor: colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
    networkRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
    networkLabel: { color: colors.textSecondary, fontSize: 13 },
    networkValue: { color: colors.text, fontSize: 13, fontWeight: '600' },
    networkSep: { height: 1, backgroundColor: colors.border },
    sendBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
    sendBtnDis: { opacity: 0.4 },
    sendBtnText: { color: colors.bg, fontSize: 15, fontWeight: '700' },
  });

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={s.title}>Send</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={s.card}>
          <View style={s.cardRow}>
            <Text style={s.label}>Token</Text>
            <TokenSelector
              selected={selectedToken}
              options={TOKENS}
              onSelect={setSelectedToken}
            />
          </View>
          <TextInput
            style={s.amountInput}
            placeholder="0.00"
            placeholderTextColor={colors.muted}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />
          <Text style={s.balance}>Balance: {selectedToken.balance} {selectedToken.symbol}</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>Recipient Address</Text>
          <View style={s.addressRow}>
            <TextInput
              style={s.addressInput}
              placeholder="Enter wallet address"
              placeholderTextColor={colors.muted}
              value={address}
              onChangeText={setAddress}
              autoCapitalize="none"
            />
            <TouchableOpacity style={s.scanBtn}>
              <Scan size={18} color={colors.accent} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={s.card}>
          <Text style={s.label}>Note (Optional)</Text>
          <View style={s.noteRow}>
            <FileText size={16} color={colors.iconMuted} />
            <TextInput
              style={s.noteInput}
              placeholder="Add a note"
              placeholderTextColor={colors.muted}
              value={note}
              onChangeText={setNote}
            />
          </View>
        </View>

        <View style={s.networkCard}>
          <View style={s.networkRow}>
            <Text style={s.networkLabel}>Network</Text>
            <Text style={s.networkValue}>Ethereum Mainnet</Text>
          </View>
          <View style={s.networkSep} />
          <View style={s.networkRow}>
            <Text style={s.networkLabel}>Estimated Fee</Text>
            <Text style={s.networkValue}>~$2.50</Text>
          </View>
          <View style={s.networkSep} />
          <View style={s.networkRow}>
            <Text style={s.networkLabel}>Arrival Time</Text>
            <Text style={s.networkValue}>~1-3 min</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[s.sendBtn, (!amount || !address || loading) && s.sendBtnDis]}
          onPress={handleSend}
          disabled={!amount || !address || loading}
        >
          <Text style={s.sendBtnText}>{loading ? 'Sending...' : 'Send'}</Text>
        </TouchableOpacity>
      </View>

      <ConfirmModal
        visible={confirmVisible}
        onClose={() => setConfirmVisible(false)}
        onConfirm={confirmSend}
        title="Confirm Send"
        message={`Send ${amount} ${selectedToken.symbol} to ${address.slice(0, 10)}...?`}
        confirmText="Confirm Send"
        type="warning"
      />
    </SafeAreaView>
  );
}
