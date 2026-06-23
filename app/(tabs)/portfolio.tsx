import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, TrendingDown, Filter } from 'lucide-react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { MOCK_ASSETS } from '../../constants/data';
import { MiniChart } from '../../components/MiniChart';
import { useTheme } from '../../components/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function PortfolioChart({ data, color = '#fcd535', width, height = 140 }: { data: number[]; color?: string; width: number; height?: number }) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const padX = 4;
  const padY = 8;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const points = data.map((val, i) => ({
    x: padX + (i / (data.length - 1)) * chartW,
    y: padY + chartH - ((val - min) / range) * chartH,
  }));

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx1 = prev.x + (curr.x - prev.x) * 0.4;
    const cpx2 = curr.x - (curr.x - prev.x) * 0.4;
    pathD += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`;
  }

  const areaD = pathD + ` L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <LinearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity="0.25" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </LinearGradient>
      </Defs>
      <Path d={areaD} fill="url(#portfolioGrad)" />
      <Path d={pathD} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export default function PortfolioScreen() {
  const { colors } = useTheme();
  const totalBalance = MOCK_ASSETS.reduce((sum, a) => sum + a.value, 0);
  const chartWidth = SCREEN_WIDTH - 88;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>Portfolio</Text>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.7}>
            <Filter size={14} color={colors.accent} />
            <Text style={[styles.filterText, { color: colors.accent }]}>All Chains</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.valueCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.valueLabel, { color: colors.textSecondary }]}>TOTAL VALUE</Text>
          <Text style={[styles.valueAmount, { color: colors.text }]}>${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
          <View style={styles.changeRow}>
            <View style={styles.changePill}>
              <TrendingUp size={13} color={colors.green} />
              <Text style={[styles.changeText, { color: colors.green }]}>+$1,234.56 (2.4%) today</Text>
            </View>
          </View>

          <View style={[styles.chartWrap, { borderTopColor: colors.border }]}>
            <PortfolioChart data={MOCK_ASSETS[0].sparkline} color={colors.accent} width={chartWidth} height={140} />
          </View>

          <View style={styles.periodRow}>
            {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((p, i) => (
              <TouchableOpacity key={p} style={[styles.periodBtn, i === 2 && { backgroundColor: colors.accent }]} activeOpacity={0.7}>
                <Text style={[styles.periodText, { color: colors.textSecondary }, i === 2 && { color: colors.bg, fontWeight: '800' }]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Allocation</Text>
          <View style={[styles.allocCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {MOCK_ASSETS.map((asset) => {
              const pct = (asset.value / totalBalance) * 100;
              return (
                <View key={asset.id} style={styles.allocRow}>
                  <View style={styles.allocLeft}>
                    <View style={[styles.allocDot, { backgroundColor: asset.color }]} />
                    <Text style={[styles.allocSymbol, { color: colors.text }]}>{asset.symbol}</Text>
                  </View>
                  <View style={[styles.allocBarWrap, { backgroundColor: colors.border }]}>
                    <View style={[styles.allocBar, { width: `${pct}%`, backgroundColor: asset.color }]} />
                  </View>
                  <View style={styles.allocRight}>
                    <Text style={[styles.allocPct, { color: colors.text }]}>{pct.toFixed(1)}%</Text>
                    <Text style={[styles.allocVal, { color: colors.muted }]}>${asset.value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Assets</Text>
          {MOCK_ASSETS.map((asset) => (
            <TouchableOpacity key={asset.id} style={[styles.assetCard, { backgroundColor: colors.card, borderColor: colors.border }]} activeOpacity={0.7}>
              <View style={styles.assetTop}>
                <View style={[styles.assetIcon, { backgroundColor: asset.color + '18' }]}>
                  <Text style={[styles.assetLetter, { color: asset.color }]}>{asset.symbol[0]}</Text>
                </View>
                <View style={styles.assetInfo}>
                  <Text style={[styles.assetSymbol, { color: colors.text }]}>{asset.symbol}</Text>
                  <Text style={[styles.assetName, { color: colors.textSecondary }]}>{asset.name}</Text>
                </View>
                <View style={styles.assetRight}>
                  <Text style={[styles.assetValue, { color: colors.text }]}>${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
                  <View style={[styles.assetChange, { backgroundColor: asset.change24h >= 0 ? 'rgba(63, 185, 80, 0.12)' : 'rgba(248, 81, 73, 0.12)' }]}>
                    {asset.change24h >= 0 ? <TrendingUp size={10} color={colors.green} /> : <TrendingDown size={10} color={colors.red} />}
                    <Text style={[styles.assetChangeText, { color: asset.change24h >= 0 ? colors.green : colors.red }]}>
                      {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                    </Text>
                  </View>
                </View>
              </View>
              <View style={[styles.assetBottom, { borderTopColor: colors.border }]}>
                <View style={styles.assetDetail}>
                  <Text style={[styles.assetDetailLabel, { color: colors.muted }]}>Balance</Text>
                  <Text style={[styles.assetDetailValue, { color: colors.textSecondary }]}>{asset.balance} {asset.symbol}</Text>
                </View>
                <View style={styles.assetDetail}>
                  <Text style={[styles.assetDetailLabel, { color: colors.muted }]}>Price</Text>
                  <Text style={[styles.assetDetailValue, { color: colors.textSecondary }]}>${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
                </View>
                <MiniChart data={asset.sparkline} color={asset.change24h >= 0 ? colors.green : colors.red} width={64} height={28} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 120, gap: 28 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '800' },
  filterBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 12, borderWidth: 1,
  },
  filterText: { fontSize: 13, fontWeight: '600' },
  valueCard: {
    borderRadius: 20, padding: 22,
    borderWidth: 1,
  },
  valueLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1, fontFamily: 'monospace' },
  valueAmount: { fontSize: 34, fontWeight: '900', marginTop: 6, letterSpacing: -1.5 },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  changePill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(63, 185, 80, 0.12)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8,
  },
  changeText: { fontSize: 13, fontWeight: '600' },
  chartWrap: { marginTop: 18, paddingTop: 16, borderTopWidth: 1 },
  periodRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  periodBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  periodText: { fontSize: 13, fontWeight: '600' },
  section: { gap: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '700' },
  allocCard: { borderRadius: 16, padding: 18, gap: 16, borderWidth: 1 },
  allocRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  allocLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, width: 58 },
  allocDot: { width: 10, height: 10, borderRadius: 5 },
  allocSymbol: { fontSize: 13, fontWeight: '700' },
  allocBarWrap: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  allocBar: { height: '100%', borderRadius: 4 },
  allocRight: { alignItems: 'flex-end', width: 68 },
  allocPct: { fontSize: 13, fontWeight: '700' },
  allocVal: { fontSize: 11, marginTop: 1 },
  assetCard: { borderRadius: 16, padding: 16, gap: 14, borderWidth: 1 },
  assetTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  assetIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  assetLetter: { fontSize: 18, fontWeight: '800' },
  assetInfo: { flex: 1, gap: 1 },
  assetSymbol: { fontSize: 15, fontWeight: '700' },
  assetName: { fontSize: 12 },
  assetRight: { alignItems: 'flex-end', gap: 4 },
  assetValue: { fontSize: 15, fontWeight: '700' },
  assetChange: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  assetChangeText: { fontSize: 11, fontWeight: '700' },
  assetBottom: {
    flexDirection: 'row', alignItems: 'center', gap: 20,
    paddingTop: 12, borderTopWidth: 1,
  },
  assetDetail: { gap: 1 },
  assetDetailLabel: { fontSize: 10, fontWeight: '600', fontFamily: 'monospace', textTransform: 'uppercase' },
  assetDetailValue: { fontSize: 12, fontWeight: '600' },
});
