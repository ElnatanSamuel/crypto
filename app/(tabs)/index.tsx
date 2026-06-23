import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell, ArrowUpRight, ArrowDownLeft, ArrowRightLeft, TrendingUp, TrendingDown,
  Eye, EyeOff, CreditCard, Percent, RefreshCw, Gift, QrCode, Smartphone,
  Zap, Shield, ChevronRight, Wallet,
} from 'lucide-react-native';
import { MOCK_ASSETS } from '../../constants/data';
import { MiniChart } from '../../components/MiniChart';
import { useTheme } from '../../components/theme';
import { useAuth } from '../../context/AuthContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COIN_IDS = ['bitcoin', 'ethereum', 'solana', 'polkadot', 'cardano', 'dogecoin'];

export default function HomeScreen() {
  const router = useRouter();
  const { colors, mode } = useTheme();
  const { user } = useAuth();
  const [hideBalance, setHideBalance] = useState(false);
  const [liveCoins, setLiveCoins] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const isDark = mode === 'dark';

  const fetchPrices = useCallback(async () => {
    try {
      const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';
      const res = await fetch(`${API_URL}/api/coins/markets?per_page=6&order=market_cap_desc`);
      if (res.ok) {
        const data = await res.json();
        setLiveCoins(data);
      }
    } catch {}
  }, []);

  useEffect(() => {
    fetchPrices();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchPrices();
    setRefreshing(false);
  }, []);

  const displayCoins = liveCoins.length > 0 ? liveCoins : MOCK_ASSETS.map(m => ({
    id: m.id,
    symbol: m.symbol,
    name: m.name,
    current_price: m.price,
    price_change_percentage_24h: m.change24h,
    sparkline_in_7d: { price: m.sparkline },
    image: '',
  }));

  const totalBalance = liveCoins.length > 0
    ? liveCoins.reduce((sum: number, c: any) => sum + (c.current_price || 0) * (MOCK_ASSETS.find(m => m.symbol === c.symbol)?.balance || 0), 0)
    : MOCK_ASSETS.reduce((sum, a) => sum + a.value, 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0b0e11' : '#f5f5f5' }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />}
      >
        {/* Gradient Hero Card */}
        <LinearGradient
          colors={isDark
            ? ['#2d1b69', '#1a1a2e', '#16213e']
            : ['#7c3aed', '#a855f7', '#f59e0b']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          {/* Top Row */}
          <View style={styles.heroTop}>
            <View style={styles.heroUser}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'A'}</Text>
              </View>
              <Text style={styles.greeting}>Hi, {user?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'Alex'}</Text>
            </View>
            <TouchableOpacity style={styles.notifBtn} onPress={() => router.push('/(modals)/notifications')}>
              <Bell size={20} color={colors.iconPrimary} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>

          {/* Balance */}
          <View style={styles.balanceSection}>
            <Text style={styles.balanceLabel}>Total Assets</Text>
            <Text style={styles.balanceAmount}>
              {hideBalance ? '••••••••' : `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </Text>
            <View style={styles.changeRow}>
              <Text style={styles.changeText}>+2.4%</Text>
              <Text style={styles.changeSub}>(+$1,234.56)</Text>
            </View>
          </View>

          {/* Hide Button */}
          <TouchableOpacity style={styles.hideBtn} onPress={() => setHideBalance(!hideBalance)} activeOpacity={0.7}>
            {hideBalance ? <EyeOff size={14} color={colors.iconMuted} /> : <Eye size={14} color={colors.iconMuted} />}
            <Text style={styles.hideBtnText}>{hideBalance ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.actionsRow}>
            <ActionBtn icon={ArrowUpRight} label="Send" color={colors.accent} onPress={() => router.push('/(tabs)/send')} />
            <ActionBtn icon={ArrowDownLeft} label="Receive" color={colors.green} onPress={() => router.push('/(modals)/receive')} />
            <ActionBtn icon={Wallet} label="Buy" color={colors.purple} onPress={() => router.push('/(modals)/buy')} />
            <ActionBtn icon={ArrowRightLeft} label="Exchange" color={colors.blue} onPress={() => router.push('/(modals)/swap')} />
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickGrid}>
            <QuickAction icon={CreditCard} label="Card" sub="Pay anywhere" color={colors.accent} onPress={() => router.push('/(modals)/card')} />
            <QuickAction icon={Percent} label="Earn" sub="12% APY" color={colors.green} onPress={() => router.push('/(modals)/earn')} />
            <QuickAction icon={RefreshCw} label="Recurring" sub="Auto buy" color={colors.blue} onPress={() => router.push('/(modals)/recurring')} />
            <QuickAction icon={Gift} label="Rewards" sub="3 new" color={colors.purple} onPress={() => router.push('/(modals)/rewards')} />
          </View>
          <View style={styles.quickGrid}>
            <QuickAction icon={QrCode} label="Scan" sub="QR code" color={colors.pink} onPress={() => router.push('/(modals)/scan')} />
            <QuickAction icon={Smartphone} label="Top Up" sub="Mobile" color={colors.orange} onPress={() => router.push('/(modals)/topup')} />
            <QuickAction icon={Zap} label="Stake" sub="Earn more" color={colors.green} onPress={() => router.push('/(modals)/stake')} />
            <QuickAction icon={Shield} label="Secure" sub="2FA on" color={colors.accent} onPress={() => router.push('/(modals)/security')} />
          </View>
        </View>

        {/* Watchlist / Market */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Watchlist</Text>
            <TouchableOpacity style={styles.seeAllBtn} onPress={() => router.push('/(tabs)/portfolio')}>
              <Text style={[styles.seeAllText, { color: colors.accent }]}>See All</Text>
              <ChevronRight size={14} color={colors.accent} />
            </TouchableOpacity>
          </View>

          {displayCoins.slice(0, 6).map((coin: any, idx: number) => {
            const mock = MOCK_ASSETS[idx] || MOCK_ASSETS[0];
            const symbol = coin.symbol?.toUpperCase() || mock.symbol;
            const name = coin.name || mock.name;
            const price = coin.current_price || mock.price;
            const change = coin.price_change_percentage_24h || mock.change24h;
            const sparkline = coin.sparkline_in_7d?.price || mock.sparkline;
            const color = mock.color;

            return (
              <TouchableOpacity
                key={coin.id || idx}
                style={[styles.assetCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                activeOpacity={0.7}
                onPress={() => router.push(`/(modals)/asset-detail?id=${coin.id || mock.id}`)}
              >
                <View style={styles.assetLeft}>
                  <View style={[styles.assetIcon, { backgroundColor: color + '18' }]}>
                    <Text style={[styles.assetLetter, { color }]}>{symbol[0]}</Text>
                  </View>
                  <View style={styles.assetInfo}>
                    <Text style={[styles.assetSymbol, { color: colors.text }]}>{symbol}</Text>
                    <Text style={[styles.assetName, { color: colors.textSecondary }]}>{name}</Text>
                  </View>
                </View>
                <MiniChart data={sparkline} color={change >= 0 ? colors.green : colors.red} width={56} height={24} />
                <View style={styles.assetRight}>
                  <Text style={[styles.assetPrice, { color: colors.text }]}>${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
                  <View style={[styles.assetChange, { backgroundColor: (change >= 0 ? colors.green : colors.red) + '1a' }]}>
                    {change >= 0 ? <TrendingUp size={10} color={colors.green} /> : <TrendingDown size={10} color={colors.red} />}
                    <Text style={[styles.assetChangeText, { color: change >= 0 ? colors.green : colors.red }]}>
                      {change >= 0 ? '+' : ''}{change.toFixed(2)}%
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionBtn({ icon: Icon, label, color = '#ffffff', onPress }: { icon: any; label: string; color?: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.actionIconWrap}>
        <Icon size={20} color={color} />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

function QuickAction({ icon: Icon, label, sub, color, onPress }: { icon: any; label: string; sub: string; color: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity style={[styles.quickCard, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.7} onPress={onPress}>
      <View style={[styles.quickIcon, { backgroundColor: color + '15' }]}>
        <Icon size={20} color={color} />
      </View>
      <Text style={[styles.quickLabel, { color: colors.text }]} numberOfLines={1}>{label}</Text>
      <Text style={[styles.quickSub, { color: colors.muted }]} numberOfLines={1}>{sub}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 120, gap: 24 },
  heroCard: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 24,
    padding: 24,
    paddingBottom: 28,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  heroUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  greeting: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f6465d',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  balanceSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1,
    marginBottom: 8,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  changeText: {
    color: '#0ecb81',
    fontSize: 14,
    fontWeight: '700',
  },
  changeSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
  },
  hideBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignSelf: 'center',
    marginBottom: 24,
  },
  hideBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  section: { paddingHorizontal: 16, gap: 14 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '700' },
  seeAllBtn: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  seeAllText: { fontSize: 13, fontWeight: '600' },
  quickGrid: { flexDirection: 'row', gap: 10 },
  quickCard: { flex: 1, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 6, alignItems: 'center', borderWidth: 1 },
  quickIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  quickLabel: { fontSize: 11, fontWeight: '600', textAlign: 'center' },
  quickSub: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  assetCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 14, gap: 12, borderWidth: 1 },
  assetLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 },
  assetIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  assetLetter: { fontSize: 17, fontWeight: '800' },
  assetInfo: { gap: 1 },
  assetSymbol: { fontSize: 15, fontWeight: '700' },
  assetName: { fontSize: 12 },
  assetRight: { alignItems: 'flex-end', gap: 4 },
  assetPrice: { fontSize: 14, fontWeight: '600' },
  assetChange: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  assetChangeText: { fontSize: 11, fontWeight: '700' },
});
