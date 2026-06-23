import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bell, ArrowUpRight, ArrowDownLeft, Repeat, CheckCircle2, Clock, XCircle } from 'lucide-react-native';
import { useTheme } from '../../components/theme';

const NOTIFICATIONS = [
  { id: '1', type: 'receive', title: 'ETH Received', desc: 'You received 0.5 ETH from 0x3f...8a2c', time: '2 min ago', status: 'unread' },
  { id: '2', type: 'send', title: 'USDC Sent', desc: '2,000 USDC sent to 0x7b...1d4e', time: '3 hours ago', status: 'read' },
  { id: '3', type: 'swap', title: 'Swap Complete', desc: 'Swapped 12.5 SOL for USDC', time: 'Yesterday', status: 'read' },
  { id: '4', type: 'alert', title: 'Price Alert', desc: 'BTC reached $67,500', time: 'Yesterday', status: 'read' },
  { id: '5', type: 'security', title: 'Security', desc: 'New login from iPhone 15 Pro', time: '2 days ago', status: 'read' },
  { id: '6', type: 'reward', title: 'Reward Claimed', desc: '$25 USDC reward claimed', time: '3 days ago', status: 'read' },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const getIcon = (type: string) => {
    if (type === 'receive') return <ArrowDownLeft size={16} color={colors.green} />;
    if (type === 'send') return <ArrowUpRight size={16} color={colors.red} />;
    if (type === 'swap') return <Repeat size={16} color={colors.blue} />;
    return <Bell size={16} color={colors.iconPrimary} />;
  };

  const getBg = (type: string) => {
    if (type === 'receive') return 'rgba(63, 185, 80, 0.12)';
    if (type === 'send') return 'rgba(248, 81, 73, 0.12)';
    if (type === 'swap') return 'rgba(88, 166, 255, 0.12)';
    return 'rgba(252, 213, 53, 0.12)';
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    title: { color: colors.text, fontSize: 20, fontWeight: '700' },
    list: { gap: 10 },
    notifCard: {
      flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
      borderRadius: 14, padding: 16, gap: 14, borderWidth: 1, borderColor: colors.border,
    },
    notifCardUnread: { borderColor: 'rgba(252, 213, 53, 0.2)' },
    notifIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    notifInfo: { flex: 1, gap: 3 },
    notifTitle: { color: colors.text, fontSize: 14, fontWeight: '700' },
    notifDesc: { color: colors.textSecondary, fontSize: 13 },
    notifTime: { color: colors.muted, fontSize: 11, marginTop: 2 },
    unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.iconPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>Notifications</Text>
          <View style={{ width: 42 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {NOTIFICATIONS.map((n) => (
            <TouchableOpacity key={n.id} style={[styles.notifCard, n.status === 'unread' && styles.notifCardUnread]} activeOpacity={0.7}>
              <View style={[styles.notifIcon, { backgroundColor: getBg(n.type) }]}>
                {getIcon(n.type)}
              </View>
              <View style={styles.notifInfo}>
                <Text style={styles.notifTitle}>{n.title}</Text>
                <Text style={styles.notifDesc}>{n.desc}</Text>
                <Text style={styles.notifTime}>{n.time}</Text>
              </View>
              {n.status === 'unread' && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
