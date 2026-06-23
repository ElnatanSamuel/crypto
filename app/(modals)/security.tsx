import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Shield, Lock, Smartphone, Key, Eye, ChevronRight, CheckCircle2 } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

const DEVICES = [
  { name: 'iPhone 15 Pro', location: 'San Francisco, CA', time: 'Active now', trusted: true },
  { name: 'Chrome on MacBook', location: 'San Francisco, CA', time: '2 hours ago', trusted: true },
  { name: 'iPad Air', location: 'New York, NY', time: '3 days ago', trusted: false },
];

export default function SecurityScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [twoFA, setTwoFA] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { gap: 16 },
    scoreCard: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: colors.border, gap: 10 },
    scoreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    scoreLabel: { color: colors.text, fontSize: 15, fontWeight: '700' },
    scoreBar: { height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: 'hidden' },
    scoreFill: { height: '100%', backgroundColor: colors.green, borderRadius: 3 },
    scoreValue: { color: colors.textSecondary, fontSize: 13 },
    scoreStatus: { color: colors.green, fontSize: 13, fontWeight: '700' },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 4, borderWidth: 1, borderColor: colors.border },
    cardTitle: { color: colors.text, fontSize: 15, fontWeight: '700', padding: 16, paddingBottom: 8 },
    settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
    settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    settingIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    settingTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
    settingDesc: { color: colors.muted, fontSize: 12, marginTop: 2 },
    sep: { height: 1, backgroundColor: colors.border, marginLeft: 64 },
    actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
    actionLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    actionTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
    loginRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, paddingLeft: 16 },
    loginSep: { borderBottomWidth: 1, borderBottomColor: colors.border },
    loginLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    loginIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(63, 185, 80, 0.12)', alignItems: 'center', justifyContent: 'center' },
    loginDevice: { color: colors.text, fontSize: 13, fontWeight: '600' },
    loginTime: { color: colors.muted, fontSize: 11, marginTop: 2 },
    loginIp: { color: colors.muted, fontSize: 11 },
    deviceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, paddingLeft: 16 },
    deviceLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    deviceDot: { width: 8, height: 8, borderRadius: 4 },
    dotGreen: { backgroundColor: colors.green },
    dotYellow: { backgroundColor: colors.accent },
    deviceName: { color: colors.text, fontSize: 13, fontWeight: '600' },
    deviceLocation: { color: colors.muted, fontSize: 11, marginTop: 2 },
    deviceRight: { alignItems: 'flex-end', gap: 4 },
    deviceTime: { color: colors.muted, fontSize: 11 },
    removeBtn: { color: colors.red, fontSize: 11, fontWeight: '600' },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Security</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Security Score */}
          <View style={styles.scoreCard}>
            <View style={styles.scoreRow}>
              <Shield size={20} color={colors.accent} />
              <Text style={styles.scoreLabel}>Security Score</Text>
            </View>
            <View style={styles.scoreBar}>
              <View style={[styles.scoreFill, { width: '85%' }]} />
            </View>
            <View style={styles.scoreRow}>
              <Text style={styles.scoreValue}>85/100</Text>
              <Text style={styles.scoreStatus}>Strong</Text>
            </View>
          </View>

          {/* 2FA */}
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIcon}>
                  <Key size={18} color={colors.accent} />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Two-Factor Auth</Text>
                  <Text style={styles.settingDesc}>SMS + Authenticator app</Text>
                </View>
              </View>
              <Switch
                value={twoFA}
                onValueChange={setTwoFA}
                trackColor={{ false: colors.border, true: 'rgba(63, 185, 80, 0.3)' }}
                thumbColor={twoFA ? colors.green : colors.muted}
              />
            </View>
            <View style={styles.sep} />
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIcon}>
                  <Smartphone size={18} color={colors.blue} />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Biometric Login</Text>
                  <Text style={styles.settingDesc}>Face ID / Touch ID</Text>
                </View>
              </View>
              <Switch
                value={biometric}
                onValueChange={setBiometric}
                trackColor={{ false: colors.border, true: 'rgba(88, 166, 255, 0.3)' }}
                thumbColor={biometric ? colors.blue : colors.muted}
              />
            </View>
          </View>

          {/* Actions */}
          <View style={styles.card}>
            <TouchableOpacity style={styles.actionRow} onPress={() => setModal({ title: 'Change Password', message: 'Redirecting to password change...' })}>
              <View style={styles.actionLeft}>
                <Lock size={18} color={colors.accent} />
                <Text style={styles.actionTitle}>Change Password</Text>
              </View>
              <ChevronRight size={16} color={colors.iconMuted} />
            </TouchableOpacity>
            <View style={styles.sep} />
            <TouchableOpacity style={styles.actionRow} onPress={() => setModal({ title: 'Recovery', message: 'Set up recovery options' })}>
              <View style={styles.actionLeft}>
                <Eye size={18} color={colors.iconMuted} />
                <Text style={styles.actionTitle}>Recovery Options</Text>
              </View>
              <ChevronRight size={16} color={colors.iconMuted} />
            </TouchableOpacity>
          </View>

          {/* Login History */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Login History</Text>
            {[
              { device: 'iPhone 15 Pro', time: 'Today, 10:30 AM', ip: '192.168.1.x' },
              { device: 'Chrome on MacBook', time: 'Today, 9:15 AM', ip: '192.168.1.x' },
              { device: 'Firefox on Windows', time: 'Yesterday, 3:42 PM', ip: '10.0.0.x' },
            ].map((login, i) => (
              <View key={i} style={[styles.loginRow, i < 2 && styles.loginSep]}>
                <View style={styles.loginLeft}>
                  <View style={styles.loginIcon}>
                    <CheckCircle2 size={12} color={colors.green} />
                  </View>
                  <View>
                    <Text style={styles.loginDevice}>{login.device}</Text>
                    <Text style={styles.loginTime}>{login.time}</Text>
                  </View>
                </View>
                <Text style={styles.loginIp}>{login.ip}</Text>
              </View>
            ))}
          </View>

          {/* Devices */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Connected Devices</Text>
            {DEVICES.map((device, i) => (
              <View key={i} style={[styles.deviceRow, i < DEVICES.length - 1 && styles.loginSep]}>
                <View style={styles.deviceLeft}>
                  <View style={[styles.deviceDot, device.trusted ? styles.dotGreen : styles.dotYellow]} />
                  <View>
                    <Text style={styles.deviceName}>{device.name}</Text>
                    <Text style={styles.deviceLocation}>{device.location}</Text>
                  </View>
                </View>
                <View style={styles.deviceRight}>
                  <Text style={styles.deviceTime}>{device.time}</Text>
                  {!device.trusted && (
                    <TouchableOpacity onPress={() => setModal({ title: 'Remove', message: `Remove ${device.name}?`, type: 'warning' })}>
                      <Text style={styles.removeBtn}>Remove</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
