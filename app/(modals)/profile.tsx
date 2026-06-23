import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Camera, Mail, Phone, MapPin, Calendar, Edit3 } from 'lucide-react-native';
import ConfirmModal from '../../components/ConfirmModal';
import { useTheme } from '../../components/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [modal, setModal] = useState<{ title: string; message: string; type?: 'success' | 'error' | 'warning' } | null>(null);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    editBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    scroll: { gap: 24 },
    avatarSection: { alignItems: 'center', gap: 8 },
    avatarWrap: { position: 'relative' },
    avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
    avatarText: { color: colors.bg, fontSize: 36, fontWeight: '800' },
    cameraBtn: {
      position: 'absolute', bottom: 0, right: 0, width: 30, height: 30, borderRadius: 15,
      backgroundColor: colors.border, borderWidth: 2, borderColor: colors.bg, alignItems: 'center', justifyContent: 'center',
    },
    profileName: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 8 },
    profileEmail: { color: colors.textSecondary, fontSize: 14 },
    statsRow: { flexDirection: 'row', gap: 10 },
    statCard: {
      flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 16, alignItems: 'center',
      borderWidth: 1, borderColor: colors.border,
    },
    statValue: { color: colors.text, fontSize: 18, fontWeight: '800' },
    statLabel: { color: colors.muted, fontSize: 11, marginTop: 4 },
    card: { backgroundColor: colors.card, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
    infoRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, gap: 14 },
    infoLabel: { color: colors.textSecondary, fontSize: 14, width: 90 },
    infoValue: { flex: 1, color: colors.text, fontSize: 14, fontWeight: '500', textAlign: 'right' },
    sep: { height: 1, backgroundColor: colors.border, marginLeft: 44 },
  });

  function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
      <View style={styles.infoRow}>
        {icon}
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    );
  }

  function Sep() {
    return <View style={styles.sep} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity style={styles.editBtn} onPress={() => setModal({ title: 'Edit', message: 'Edit profile' })}>
            <Edit3 size={16} color={colors.accent} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Avatar */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>A</Text>
              </View>
              <TouchableOpacity style={styles.cameraBtn}>
                <Camera size={14} color={colors.iconMuted} />
              </TouchableOpacity>
            </View>
            <Text style={styles.profileName}>Alex Johnson</Text>
            <Text style={styles.profileEmail}>alex@crypto.com</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>$90,417</Text>
              <Text style={styles.statLabel}>Portfolio</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>142</Text>
              <Text style={styles.statLabel}>Transactions</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>6</Text>
              <Text style={styles.statLabel}>Assets</Text>
            </View>
          </View>

          {/* Info */}
          <View style={styles.card}>
            <InfoRow icon={<Mail size={16} color={colors.iconMuted} />} label="Email" value="alex@crypto.com" />
            <Sep />
            <InfoRow icon={<Phone size={16} color={colors.iconMuted} />} label="Phone" value="+1 (555) 123-4567" />
            <Sep />
            <InfoRow icon={<MapPin size={16} color={colors.iconMuted} />} label="Location" value="San Francisco, CA" />
            <Sep />
            <InfoRow icon={<Calendar size={16} color={colors.iconMuted} />} label="Member since" value="Jan 2024" />
          </View>
        </ScrollView>
      </View>
      <ConfirmModal visible={!!modal} onClose={() => setModal(null)} onConfirm={() => setModal(null)} title={modal?.title || ''} message={modal?.message || ''} type={modal?.type} />
    </SafeAreaView>
  );
}
