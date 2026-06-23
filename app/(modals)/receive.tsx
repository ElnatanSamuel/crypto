import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Copy, Share2, QrCode, Check } from 'lucide-react-native';
import TokenSelector from '../../components/TokenSelector';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const TOKENS = [
  { id: 'eth', symbol: 'ETH', name: 'Ethereum', color: '#627eea', balance: '8.21' },
  { id: 'btc', symbol: 'BTC', name: 'Bitcoin', color: '#f7931a', balance: '0.54' },
  { id: 'sol', symbol: 'SOL', name: 'Solana', color: '#9945ff', balance: '120.50' },
];

const ADDRESSES: Record<string, string> = {
  eth: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD78',
  btc: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
  sol: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
};

export default function ReceiveScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selectedToken, setSelectedToken] = useState(TOKENS[0]);
  const [copied, setCopied] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const address = ADDRESSES[selectedToken.id] || '';

  const handleCopy = () => {
    setCopied(true);
    setConfirmVisible(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: `Receive ${selectedToken.symbol} at:\n${address}` });
    } catch {}
  };

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    tokenSection: { marginBottom: 24, zIndex: 10 },
    label: { color: colors.textSecondary, fontSize: 12, fontWeight: '600', marginBottom: 8 },
    qrSection: { alignItems: 'center', marginBottom: 24 },
    qrBox: { width: 200, height: 200, borderRadius: 20, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', position: 'relative' },
    qrInner: { width: 140, height: 140, borderRadius: 12, backgroundColor: colors.text, alignItems: 'center', justifyContent: 'center' },
    qrCorner: { position: 'absolute', width: 20, height: 20, borderColor: colors.accent },
    addressCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border, gap: 12 },
    addressLabel: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
    addressBox: { backgroundColor: colors.border, borderRadius: 10, padding: 14 },
    addressText: { color: colors.text, fontSize: 13, fontFamily: 'monospace', lineHeight: 20 },
    addressActions: { flexDirection: 'row', gap: 10 },
    copyBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: 'rgba(252, 213, 53, 0.1)', borderRadius: 10, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(252, 213, 53, 0.2)' },
    copyBtnText: { color: colors.accent, fontSize: 14, fontWeight: '700' },
    shareBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: 'rgba(88, 166, 255, 0.1)', borderRadius: 10, paddingVertical: 12, borderWidth: 1, borderColor: 'rgba(88, 166, 255, 0.2)' },
    shareBtnText: { color: colors.blue, fontSize: 14, fontWeight: '700' },
    warningCard: { backgroundColor: 'rgba(248, 81, 73, 0.08)', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: 'rgba(248, 81, 73, 0.15)', gap: 6, marginTop: 16 },
    warningTitle: { color: colors.red, fontSize: 13, fontWeight: '700' },
    warningText: { color: colors.textSecondary, fontSize: 12, lineHeight: 18 },
  });

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={s.title}>Receive</Text>
          <View style={{ width: 42 }} />
        </View>

        <View style={s.tokenSection}>
          <Text style={s.label}>Select Token</Text>
          <TokenSelector
            selected={selectedToken}
            options={TOKENS}
            onSelect={setSelectedToken}
          />
        </View>

        <View style={s.qrSection}>
          <View style={s.qrBox}>
            <View style={s.qrInner}>
              <QrCode size={80} color={colors.border} />
            </View>
            <View style={[s.qrCorner, { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3 }]} />
            <View style={[s.qrCorner, { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3 }]} />
            <View style={[s.qrCorner, { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3 }]} />
            <View style={[s.qrCorner, { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3 }]} />
          </View>
        </View>

        <View style={s.addressCard}>
          <Text style={s.addressLabel}>Your {selectedToken.symbol} Address</Text>
          <View style={s.addressBox}>
            <Text style={s.addressText} numberOfLines={2}>{address}</Text>
          </View>
          <View style={s.addressActions}>
            <TouchableOpacity style={s.copyBtn} onPress={handleCopy}>
              {copied ? <Check size={16} color={colors.green} /> : <Copy size={16} color={colors.accent} />}
              <Text style={[s.copyBtnText, copied && { color: colors.green }]}>{copied ? 'Copied!' : 'Copy Address'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={s.shareBtn} onPress={handleShare}>
              <Share2 size={16} color={colors.blue} />
              <Text style={s.shareBtnText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={s.warningCard}>
          <Text style={s.warningTitle}>Important</Text>
          <Text style={s.warningText}>Only send {selectedToken.symbol} to this address on the correct network. Sending any other asset may result in permanent loss.</Text>
        </View>
      </View>

      <ConfirmModal
        visible={confirmVisible}
        onClose={() => setConfirmVisible(false)}
        onConfirm={() => setConfirmVisible(false)}
        title="Copied"
        message="Address copied to clipboard"
        confirmText="OK"
        type="success"
      />
    </SafeAreaView>
  );
}
