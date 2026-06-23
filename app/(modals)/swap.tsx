import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowDownUp } from 'lucide-react-native';
import TokenSelector from '../../components/TokenSelector';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const TOKENS = [
  { id: 'btc', symbol: 'BTC', name: 'Bitcoin', color: '#f7931a', balance: '0.5432' },
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', color: '#627eea', balance: '8.2100' },
  { id: 'sol', symbol: 'SOL', name: 'Solana', color: '#9945ff', balance: '120.50' },
  { id: 'usdc', symbol: 'USDC', name: 'USD Coin', color: '#2775ca', balance: '12,458.00' },
];

export default function SwapScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [fromToken, setFromToken] = useState(TOKENS[0]);
  const [toToken, setToToken] = useState(TOKENS[3]);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const prices: Record<string, number> = {
    btc: 67420, eth: 3890, sol: 145.2, usdc: 1,
  };

  const calcEstimated = (text: string) => {
    if (!text) { setToAmount(''); return; }
    const from = parseFloat(text);
    const fromPrice = prices[fromToken.id];
    const toPrice = prices[toToken.id];
    setToAmount((from * fromPrice / toPrice).toFixed(6));
  };

  const handleSwap = () => {
    if (!fromAmount) return;
    setConfirmVisible(true);
  };

  const confirmSwap = () => {
    setConfirmVisible(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmVisible(true);
    }, 1500);
  };

  const switchTokens = () => {
    const tmpFrom = fromToken;
    const tmpAmount = fromAmount;
    setFromToken(toToken);
    setToToken(tmpFrom);
    setFromAmount(toAmount);
    setToAmount(tmpAmount);
  };

  const fromBalance = parseFloat(prices[fromToken.id]?.toString() || '0');
  const toBalance = parseFloat(prices[toToken.id]?.toString() || '0');
  const convertedIdr = fromAmount
    ? (parseFloat(fromAmount) * fromBalance * 15500).toLocaleString('id-ID')
    : '0';

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, gap: 12 },
    cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    label: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
    amountInput: { color: colors.text, fontSize: 32, fontWeight: '700' },
    convertedAmount: { color: colors.text, fontSize: 22, fontWeight: '600' },
    balance: { color: colors.muted, fontSize: 12 },
    switchWrap: { alignItems: 'center', marginVertical: -6, zIndex: 1 },
    switchBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.border, borderWidth: 2, borderColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
    feeCard: { backgroundColor: colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border, marginTop: 8 },
    feeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
    feeLabel: { color: colors.textSecondary, fontSize: 13 },
    feeValue: { color: colors.text, fontSize: 13, fontWeight: '600' },
    feeSep: { height: 1, backgroundColor: colors.border },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
    totalLabel: { color: colors.textSecondary, fontSize: 14, fontWeight: '600' },
    totalValue: { color: colors.accent, fontSize: 14, fontWeight: '700' },
    swapBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 16 },
    swapBtnDis: { opacity: 0.4 },
    swapBtnText: { color: colors.bg, fontSize: 15, fontWeight: '700' },
  });

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={s.title}>Swap</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={s.card}>
          <View style={s.cardRow}>
            <Text style={s.label}>Select Token</Text>
            <TokenSelector
              selected={fromToken}
              options={TOKENS}
              onSelect={setFromToken}
            />
          </View>
          <TextInput
            style={s.amountInput}
            placeholder="0.00"
            placeholderTextColor={colors.muted}
            value={fromAmount}
            onChangeText={(t) => { setFromAmount(t); calcEstimated(t); }}
            keyboardType="decimal-pad"
          />
          <Text style={s.balance}>Balance: {fromToken.balance} {fromToken.symbol}</Text>
        </View>

        <View style={s.switchWrap}>
          <TouchableOpacity style={s.switchBtn} onPress={switchTokens}>
            <ArrowDownUp size={18} color={colors.blue} />
          </TouchableOpacity>
        </View>

        <View style={s.card}>
          <View style={s.cardRow}>
            <Text style={s.label}>Pay With</Text>
            <TokenSelector
              selected={toToken}
              options={TOKENS}
              onSelect={setToToken}
            />
          </View>
          <Text style={s.convertedAmount}>Rp {convertedIdr}</Text>
          <Text style={s.balance}>Balance: {toToken.balance} {toToken.symbol}</Text>
        </View>

        <View style={s.feeCard}>
          <View style={s.feeRow}>
            <Text style={s.feeLabel}>Transaction fee</Text>
            <Text style={s.feeValue}>Free</Text>
          </View>
          <View style={s.feeSep} />
          <View style={s.feeRow}>
            <Text style={s.feeLabel}>Avg. time process</Text>
            <Text style={s.feeValue}>1 minutes</Text>
          </View>
        </View>

        <View style={s.totalRow}>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalValue}>{fromAmount || '0'} {fromToken.symbol}</Text>
        </View>

        <TouchableOpacity
          style={[s.swapBtn, (!fromAmount || loading) && s.swapBtnDis]}
          onPress={handleSwap}
          disabled={!fromAmount || loading}
        >
          <Text style={s.swapBtnText}>
            {loading ? 'Swapping...' : `Swap ${fromToken.symbol} for ${toToken.symbol}`}
          </Text>
        </TouchableOpacity>
      </View>

      <ConfirmModal
        visible={confirmVisible}
        onClose={() => setConfirmVisible(false)}
        onConfirm={confirmSwap}
        title="Confirm Swap"
        message={`Swap ${fromAmount} ${fromToken.symbol} for ~${toAmount} ${toToken.symbol}?`}
        confirmText="Confirm Swap"
        type="warning"
      />
    </SafeAreaView>
  );
}
