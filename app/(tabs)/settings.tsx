import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ChevronRight,
  Fingerprint,
  Key,
  Shield,
  FileText,
  DollarSign,
  Globe,
  Bell,
  Moon,
  HelpCircle,
  MessageCircle,
  BookOpen,
  Lock,
  LogOut,
} from 'lucide-react-native';
import { useTheme } from '../../components/theme';
import { useAuth } from '../../context/AuthContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, toggleTheme, mode } = useTheme();
  const { user, signOut } = useAuth();
  const [biometric, setBiometric] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const nav = (screen: string) => router.push(`/(modals)/${screen}`);

  const handleLogout = async () => {
    await signOut();
    router.replace('/(auth)/login');
  };

  const displayName = user?.full_name || 'User';
  const displayEmail = user?.email || '';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

        {/* Profile */}
        <TouchableOpacity style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.7} onPress={() => nav('profile')}>
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={[styles.avatarText, { color: colors.bg }]}>{displayName[0]?.toUpperCase() || 'U'}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.text }]}>{displayName}</Text>
            <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>{displayEmail}</Text>
          </View>
           <ChevronRight size={16} color={colors.iconMuted} />
        </TouchableOpacity>

        {/* Security */}
        <View style={styles.group}>
          <Text style={[styles.groupLabel, { color: colors.muted }]}>SECURITY</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Row icon={<Fingerprint size={18} color={colors.accent} />} label="Biometric Login" trailing={<Switch value={biometric} onValueChange={setBiometric} trackColor={{ false: '#30363d', true: colors.green }} thumbColor={colors.text} />} onPress={() => {}} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Key size={18} color={colors.accent} />} label="Change PIN" onPress={() => nav('setting-detail?id=pin')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Shield size={18} color={colors.accent} />} label="Two-Factor Auth" trailing={<Text style={[styles.trailingGreen, { color: colors.green }]}>Enabled</Text>} onPress={() => {}} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<FileText size={18} color={colors.accent} />} label="Recovery Phrase" onPress={() => nav('setting-detail?id=recovery')} textColor={colors.text} mutedColor={colors.muted} />
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.group}>
          <Text style={[styles.groupLabel, { color: colors.muted }]}>PREFERENCES</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Row icon={<DollarSign size={18} color={colors.accent} />} label="Default Currency" trailing={<Text style={[styles.trailingGray, { color: colors.textSecondary }]}>USD</Text>} onPress={() => nav('setting-detail?id=currency')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Globe size={18} color={colors.accent} />} label="Network" trailing={<Text style={[styles.trailingGray, { color: colors.textSecondary }]}>Ethereum</Text>} onPress={() => nav('setting-detail?id=network')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Bell size={18} color={colors.accent} />} label="Notifications" trailing={<Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: '#30363d', true: colors.green }} thumbColor={colors.text} />} onPress={() => nav('notifications')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Moon size={18} color={colors.accent} />} label="Dark Mode" trailing={<Switch value={mode === 'dark'} onValueChange={toggleTheme} trackColor={{ false: '#30363d', true: colors.green }} thumbColor={colors.text} />} onPress={() => {}} textColor={colors.text} mutedColor={colors.muted} />
          </View>
        </View>

        {/* Support */}
        <View style={styles.group}>
          <Text style={[styles.groupLabel, { color: colors.muted }]}>SUPPORT</Text>
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Row icon={<HelpCircle size={18} color={colors.iconSecondary} />} label="Help Center" onPress={() => nav('setting-detail?id=help')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<MessageCircle size={18} color={colors.iconSecondary} />} label="Contact Support" onPress={() => nav('setting-detail?id=support')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<BookOpen size={18} color={colors.iconSecondary} />} label="Terms of Service" onPress={() => nav('setting-detail?id=terms')} textColor={colors.text} mutedColor={colors.muted} />
            <Sep color={colors.border} />
            <Row icon={<Lock size={18} color={colors.accent} />} label="Privacy Policy" onPress={() => nav('setting-detail?id=privacy')} textColor={colors.text} mutedColor={colors.muted} />
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: 'rgba(248, 81, 73, 0.06)', borderColor: 'rgba(248, 81, 73, 0.12)' }]} activeOpacity={0.8} onPress={handleLogout}>
          <LogOut size={18} color={colors.red} />
          <Text style={[styles.logoutText, { color: colors.red }]}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={[styles.version, { color: colors.muted }]}>CryptoVault v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ icon, label, trailing, onPress, textColor, mutedColor }: { icon: React.ReactNode; label: string; trailing?: React.ReactNode; onPress?: () => void; textColor?: string; mutedColor?: string }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity style={styles.row} activeOpacity={0.6} onPress={onPress}>
      {icon}
      <Text style={[styles.rowLabel, { color: textColor || '#e6edf3' }]}>{label}</Text>
      {trailing || <ChevronRight size={14} color={mutedColor || colors.iconMuted} />}
    </TouchableOpacity>
  );
}

function Sep({ color }: { color?: string }) {
  return <View style={[styles.sep, { backgroundColor: color || '#21262d' }]} />;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 120, gap: 28 },
  title: { fontSize: 28, fontWeight: '800' },
  profileCard: {
    flexDirection: 'row', alignItems: 'center',
    borderRadius: 16, padding: 18, gap: 14, borderWidth: 1,
  },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 22, fontWeight: '800' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: '700' },
  profileEmail: { fontSize: 13, marginTop: 2 },
  group: { gap: 10 },
  groupLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, fontFamily: 'monospace' },
  card: { borderRadius: 16, overflow: 'hidden', borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, gap: 14 },
  rowLabel: { flex: 1, fontSize: 14, fontWeight: '500' },
  trailingGreen: { fontSize: 12, fontWeight: '600' },
  trailingGray: { fontSize: 12, fontWeight: '600' },
  sep: { height: 1, marginLeft: 48 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    borderWidth: 1,
    paddingVertical: 16, borderRadius: 14,
  },
  logoutText: { fontSize: 15, fontWeight: '700' },
  version: { fontSize: 11, textAlign: 'center', fontFamily: 'monospace' },
});
