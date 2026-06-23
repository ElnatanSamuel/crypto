import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Camera, Copy, QrCode, Flashlight, FlashlightOff } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

export default function ScanScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [address, setAddress] = useState('');
  const [flash, setFlash] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const handlePaste = async () => {
    setAddress('0x742d35Cc6634C0532925a3b844Bc9e7595f2bD78');
    setModal({ title: 'Pasted', message: 'Address pasted from clipboard', type: 'success' });
  };

  const handleConfirm = () => {
    if (!address.trim()) {
      setModal({ title: 'Error', message: 'Please enter or scan an address', type: 'error' });
      return;
    }
    setModal({ title: 'Address Confirmed', message: address.substring(0, 20) + '...', type: 'success' });
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    cameraArea: { alignItems: 'center', gap: 16, marginBottom: 24 },
    cameraBox: {
      width: 240, height: 240, borderRadius: 20, backgroundColor: '#0d1117', borderWidth: 1, borderColor: colors.border,
      alignItems: 'center', justifyContent: 'center', position: 'relative',
    },
    corner: { position: 'absolute', width: 24, height: 24, borderColor: colors.accent },
    cornerTL: { top: -1, left: -1, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 16 },
    cornerTR: { top: -1, right: -1, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 16 },
    cornerBL: { bottom: -1, left: -1, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 16 },
    cornerBR: { bottom: -1, right: -1, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 16 },
    cameraCenter: { opacity: 0.3 },
    cameraHint: { color: colors.muted, fontSize: 13, textAlign: 'center' },
    cameraActions: { flexDirection: 'row', gap: 32 },
    cameraActionBtn: { alignItems: 'center', gap: 6 },
    cameraActionText: { color: colors.textSecondary, fontSize: 12 },
    manualSection: { gap: 12, marginBottom: 24 },
    dividerText: { color: colors.muted, fontSize: 13, textAlign: 'center' },
    inputWrap: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
    input: { flex: 1, color: colors.text, fontSize: 14, paddingHorizontal: 16, paddingVertical: 14 },
    pasteBtn: { paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
    confirmBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
    confirmText: { color: colors.bg, fontSize: 15, fontWeight: '700' },
    recentSection: { gap: 8 },
    recentTitle: { color: colors.text, fontSize: 14, fontWeight: '700', marginBottom: 4 },
    recentRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border },
    recentIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    recentInfo: { flex: 1 },
    recentName: { color: colors.text, fontSize: 14, fontWeight: '600' },
    recentAddr: { color: colors.muted, fontSize: 12, marginTop: 2 },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Scan QR Code</Text>
          <View style={{ width: 42 }} />
        </View>

        {/* Camera Area */}
        <View style={styles.cameraArea}>
          <View style={styles.cameraBox}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
            <View style={styles.cameraCenter}>
              <QrCode size={48} color={colors.iconMuted} />
            </View>
          </View>
          <Text style={styles.cameraHint}>Position QR code within the frame</Text>
          <View style={styles.cameraActions}>
            <TouchableOpacity style={styles.cameraActionBtn} onPress={() => setFlash(!flash)}>
              {flash ? <Flashlight size={20} color={colors.accent} /> : <FlashlightOff size={20} color={colors.accent} />}
              <Text style={styles.cameraActionText}>{flash ? 'Flash On' : 'Flash Off'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cameraActionBtn} onPress={() => setModal({ title: 'Gallery', message: 'Open photo library' })}>
              <Camera size={20} color={colors.iconMuted} />
              <Text style={styles.cameraActionText}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Manual Input */}
        <View style={styles.manualSection}>
          <Text style={styles.dividerText}>Or enter address manually</Text>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Enter wallet address"
              placeholderTextColor={colors.muted}
              value={address}
              onChangeText={setAddress}
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.pasteBtn} onPress={handlePaste}>
              <Copy size={16} color={colors.iconMuted} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
            <Text style={styles.confirmText}>Confirm Address</Text>
          </TouchableOpacity>
        </View>

        {/* Recent */}
        <View style={styles.recentSection}>
          <Text style={styles.recentTitle}>Recent Addresses</Text>
          {[
            { name: 'My MetaMask', addr: '0x742d...2bD78' },
            { name: 'Binance', addr: '0x3f1c...8a2c' },
          ].map((r, i) => (
            <TouchableOpacity
              key={i}
              style={styles.recentRow}
              onPress={() => { setAddress(r.addr); setModal({ title: 'Selected', message: r.addr }); }}
            >
              <View style={styles.recentIcon}>
                <QrCode size={14} color={colors.iconMuted} />
              </View>
              <View style={styles.recentInfo}>
                <Text style={styles.recentName}>{r.name}</Text>
                <Text style={styles.recentAddr}>{r.addr}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => { setModal(null); if (modal?.title === 'Address Confirmed') router.back(); }} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
