import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, ChevronRight, CreditCard, Headphones, BookOpen, Shield, HelpCircle, MessageCircle, FileText, Eye, EyeOff, Lock, Smartphone, History, Coins, Zap, Gift, ScanLine, Phone, TrendingUp } from 'lucide-react-native';
import BottomSheet from '../../components/BottomSheet';
import ConfirmModal from '../../components/ConfirmModal';
import Keypad from '../../components/Keypad';
import { useTheme } from '../../components/theme';

const CURRENCIES = [
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound' },
  { code: 'JPY', flag: '🇯🇵', name: 'Japanese Yen' },
  { code: 'AUD', flag: '🇦🇺', name: 'Australian Dollar' },
  { code: 'CAD', flag: '🇨🇦', name: 'Canadian Dollar' },
  { code: 'CHF', flag: '🇨🇭', name: 'Swiss Franc' },
  { code: 'CNY', flag: '🇨🇳', name: 'Chinese Yuan' },
];

const NETWORKS = [
  { name: 'Ethereum', color: '#627eea' },
  { name: 'Polygon', color: '#8247e5' },
  { name: 'Arbitrum', color: '#28a0f0' },
  { name: 'Optimism', color: '#ff0420' },
  { name: 'Base', color: '#0052ff' },
  { name: 'Solana', color: '#9945ff' },
];

export default function SettingDetailScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedNetwork, setSelectedNetwork] = useState('Ethereum');
  const [currencySheet, setCurrencySheet] = useState(false);
  const [networkSheet, setNetworkSheet] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');

  const [pinStep, setPinStep] = useState(1);
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [show2fa, setShow2fa] = useState(false);
  const [twoFaEnabled, setTwoFaEnabled] = useState(false);

  const getTitle = () => {
    const titles: Record<string, string> = {
      pin: 'Change PIN', currency: 'Default Currency', network: 'Network',
      help: 'Help Center', support: 'Contact Support', terms: 'Terms of Service',
      privacy: 'Privacy Policy', card: 'Crypto Card', earn: 'Earn',
      recurring: 'Recurring Buys', rewards: 'Rewards', scan: 'QR Scanner',
      topup: 'Mobile Top Up', stake: 'Staking', security: 'Security',
    };
    return titles[id || ''] || 'Settings';
  };

  const showConfirm = (msg: string) => {
    setConfirmMessage(msg);
    setConfirmVisible(true);
  };

  const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.bg },
    content: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    backBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { color: colors.text, fontSize: 20, fontWeight: '700' },
    scroll: { flex: 1 },
    card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
    optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    optionRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    optionText: { color: colors.text, fontSize: 15, fontWeight: '500' },
    networkDot: { width: 10, height: 10, borderRadius: 5 },
    sheetOption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
    sheetOptionText: { color: colors.text, fontSize: 15, fontWeight: '500' },
    checkmark: { color: colors.accent, fontSize: 18, fontWeight: '700' },
    centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 24 },
    stepLabel: { color: colors.textSecondary, fontSize: 16, fontWeight: '600' },
    progressDots: { flexDirection: 'row', gap: 10 },
    progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.border },
    progressDotActive: { backgroundColor: colors.accent },
    helpCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12, gap: 14 },
    helpIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    helpInfo: { flex: 1 },
    helpTitle: { color: colors.text, fontSize: 15, fontWeight: '700' },
    helpDesc: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    fieldLabel: { color: colors.textSecondary, fontSize: 12, fontWeight: '600', marginBottom: 8 },
    textInput: { color: colors.text, fontSize: 14, backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
    textArea: { height: 120, paddingTop: 12 },
    sendBtn: { backgroundColor: colors.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
    sendBtnText: { color: colors.bg, fontSize: 15, fontWeight: '700' },
    policyCard: { backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
    policyTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginBottom: 8 },
    policyText: { color: colors.textSecondary, fontSize: 13, lineHeight: 20 },
    virtualCard: { backgroundColor: colors.accent, borderRadius: 16, padding: 24, marginBottom: 20 },
    cardTitle: { color: colors.bg, fontSize: 14, fontWeight: '600', marginBottom: 20 },
    cardNumber: { color: colors.bg, fontSize: 22, fontWeight: '700', letterSpacing: 2, marginBottom: 20 },
    cardBottom: { flexDirection: 'row', justifyContent: 'space-between' },
    cardName: { color: colors.bg, fontSize: 13, fontWeight: '600' },
    cardExpiry: { color: colors.bg, fontSize: 13, fontWeight: '600' },
    cardActions: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    cardActionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.card, borderRadius: 12, paddingVertical: 14, borderWidth: 1, borderColor: colors.border },
    cardActionText: { color: colors.red, fontSize: 14, fontWeight: '600' },
    sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 12 },
    txRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 8 },
    txName: { color: colors.text, fontSize: 14, fontWeight: '600' },
    txDate: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    txAmount: { color: colors.text, fontSize: 15, fontWeight: '700' },
    earnCard: { backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
    earnHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    earnToken: { color: colors.text, fontSize: 18, fontWeight: '700' },
    earnApy: { color: colors.green, fontSize: 16, fontWeight: '700' },
    earnDetails: { flexDirection: 'row', gap: 16, marginBottom: 12 },
    earnLabel: { color: colors.textSecondary, fontSize: 12 },
    earnBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
    earnBtnText: { color: colors.bg, fontSize: 14, fontWeight: '700' },
    recurringCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
    recurringToken: { color: colors.text, fontSize: 15, fontWeight: '600' },
    recurringFreq: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    cancelText: { color: colors.red, fontSize: 13, fontWeight: '600' },
    createBtn: { backgroundColor: 'rgba(252, 213, 53, 0.1)', borderRadius: 12, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(252, 213, 53, 0.2)', marginTop: 8 },
    createBtnText: { color: colors.accent, fontSize: 15, fontWeight: '700' },
    rewardCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
    rewardTitle: { color: colors.text, fontSize: 14, fontWeight: '600' },
    rewardAmount: { color: colors.accent, fontSize: 16, fontWeight: '700', marginTop: 4 },
    claimedText: { color: colors.muted, fontSize: 13, fontWeight: '600' },
    claimBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
    claimBtnText: { color: colors.bg, fontSize: 14, fontWeight: '700' },
    scanPlaceholder: { alignItems: 'center', gap: 16, backgroundColor: colors.card, borderRadius: 20, padding: 40, borderWidth: 1, borderColor: colors.border },
    scanText: { color: colors.text, fontSize: 16, fontWeight: '600' },
    scanSubtext: { color: colors.textSecondary, fontSize: 13, textAlign: 'center' },
    phoneRow: { flexDirection: 'row', gap: 10 },
    phoneCode: { backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center' },
    phoneCodeText: { color: colors.text, fontSize: 14, fontWeight: '600' },
    phoneInput: { flex: 1, color: colors.text, fontSize: 14, backgroundColor: colors.border, borderRadius: 10, paddingHorizontal: 14 },
    amountGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
    amountOption: { flex: 1, minWidth: '45%', backgroundColor: colors.card, borderRadius: 12, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    amountText: { color: colors.text, fontSize: 16, fontWeight: '700' },
    stakeCard: { backgroundColor: colors.card, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 12 },
    stakeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    stakeToken: { color: colors.text, fontSize: 18, fontWeight: '700' },
    stakeApy: { color: colors.accent, fontSize: 16, fontWeight: '700' },
    stakeLock: { color: colors.textSecondary, fontSize: 13, marginBottom: 12 },
    stakeBtn: { backgroundColor: colors.accent, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
    stakeBtnText: { color: colors.bg, fontSize: 14, fontWeight: '700' },
    securityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    securityLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    securityLabel: { color: colors.text, fontSize: 15, fontWeight: '500' },
  });

  function Header({ title, onBack }: { title: string; onBack: () => void }) {
    return (
      <View style={s.header}>
        <TouchableOpacity onPress={onBack} style={s.backBtn}>
          <ArrowLeft size={20} color={colors.iconPrimary} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{title}</Text>
        <View style={{ width: 42 }} />
      </View>
    );
  }

  if (id === 'pin') {
    const pinLabels = ['Enter old PIN', 'Enter new PIN', 'Confirm new PIN'];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Change PIN" onBack={() => router.back()} />
          <View style={s.centerContent}>
            <Text style={s.stepLabel}>{pinLabels[pinStep - 1]}</Text>
            <View style={s.progressDots}>
              {[1, 2, 3].map(i => (
                <View key={i} style={[s.progressDot, i <= pinStep && s.progressDotActive]} />
              ))}
            </View>
            <Keypad
              length={6}
              onComplete={(pin) => {
                if (pinStep === 1) { setOldPin(pin); setPinStep(2); }
                else if (pinStep === 2) { setNewPin(pin); setPinStep(3); }
                else if (pinStep === 3) {
                  if (pin === newPin) showConfirm('PIN changed successfully');
                  else showConfirm('PINs do not match');
                }
              }}
            />
          </View>
        </View>
        <ConfirmModal
          visible={confirmVisible}
          onClose={() => { setConfirmVisible(false); if (confirmMessage.includes('success')) { setPinStep(1); setOldPin(''); setNewPin(''); setConfirmPin(''); router.back(); } }}
          onConfirm={() => { setConfirmVisible(false); if (confirmMessage.includes('success')) { setPinStep(1); setOldPin(''); setNewPin(''); setConfirmPin(''); router.back(); } }}
          title={confirmMessage.includes('success') ? 'Success' : 'Error'}
          message={confirmMessage}
          confirmText="OK"
          type={confirmMessage.includes('success') ? 'success' : 'danger'}
        />
      </SafeAreaView>
    );
  }

  if (id === 'currency') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Default Currency" onBack={() => router.back()} />
          <TouchableOpacity style={s.card} onPress={() => setCurrencySheet(true)}>
            <View style={s.optionRow}>
              <Text style={s.optionText}>{CURRENCIES.find(c => c.code === selectedCurrency)?.flag} {selectedCurrency}</Text>
              <ChevronRight size={18} color={colors.iconMuted} />
            </View>
          </TouchableOpacity>
          <BottomSheet visible={currencySheet} onClose={() => setCurrencySheet(false)} title="Select Currency">
            {CURRENCIES.map(c => (
              <TouchableOpacity key={c.code} style={s.sheetOption} onPress={() => { setSelectedCurrency(c.code); setCurrencySheet(false); }}>
                <Text style={s.sheetOptionText}>{c.flag}  {c.code} - {c.name}</Text>
                {selectedCurrency === c.code && <Text style={s.checkmark}>✓</Text>}
              </TouchableOpacity>
            ))}
          </BottomSheet>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'network') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Network" onBack={() => router.back()} />
          <TouchableOpacity style={s.card} onPress={() => setNetworkSheet(true)}>
            <View style={s.optionRow}>
              <View style={s.optionRowLeft}>
                <View style={[s.networkDot, { backgroundColor: NETWORKS.find(n => n.name === selectedNetwork)?.color }]} />
                <Text style={s.optionText}>{selectedNetwork}</Text>
              </View>
              <ChevronRight size={18} color={colors.iconMuted} />
            </View>
          </TouchableOpacity>
          <BottomSheet visible={networkSheet} onClose={() => setNetworkSheet(false)} title="Select Network">
            {NETWORKS.map(n => (
              <TouchableOpacity key={n.name} style={s.sheetOption} onPress={() => { setSelectedNetwork(n.name); setNetworkSheet(false); }}>
                <View style={s.optionRowLeft}>
                  <View style={[s.networkDot, { backgroundColor: n.color }]} />
                  <Text style={s.sheetOptionText}>{n.name}</Text>
                </View>
                {selectedNetwork === n.name && <Text style={s.checkmark}>✓</Text>}
              </TouchableOpacity>
            ))}
          </BottomSheet>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'help') {
    const cards = [
      { icon: HelpCircle, title: 'FAQ', desc: 'Find answers to common questions', color: colors.accent },
      { icon: MessageCircle, title: 'Contact Support', desc: 'Get help from our team', color: colors.blue },
      { icon: BookOpen, title: 'Guide', desc: 'Learn how to use the app', color: colors.green },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Help Center" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {cards.map((c, i) => (
              <TouchableOpacity key={i} style={s.helpCard}>
                <View style={[s.helpIcon, { backgroundColor: `${c.color}20` }]}>
                  <c.icon size={24} color={c.color} />
                </View>
                <View style={s.helpInfo}>
                  <Text style={s.helpTitle}>{c.title}</Text>
                  <Text style={s.helpDesc}>{c.desc}</Text>
                </View>
                <ChevronRight size={18} color={colors.iconMuted} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'support') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Contact Support" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            <View style={s.card}>
              <Text style={s.fieldLabel}>Name</Text>
              <TextInput style={s.textInput} placeholder="Your name" placeholderTextColor={colors.muted} value={name} onChangeText={setName} />
            </View>
            <View style={s.card}>
              <Text style={s.fieldLabel}>Email</Text>
              <TextInput style={s.textInput} placeholder="you@email.com" placeholderTextColor={colors.muted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            </View>
            <View style={s.card}>
              <Text style={s.fieldLabel}>Message</Text>
              <TextInput style={[s.textInput, s.textArea]} placeholder="Describe your issue..." placeholderTextColor={colors.muted} value={message} onChangeText={setMessage} multiline numberOfLines={4} textAlignVertical="top" />
            </View>
            <TouchableOpacity style={s.sendBtn} onPress={() => showConfirm('Message sent! Our team will respond within 24 hours.')}>
              <Text style={s.sendBtnText}>Send Message</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => { setConfirmVisible(false); router.back(); }} onConfirm={() => { setConfirmVisible(false); router.back(); }} title="Sent" message={confirmMessage} confirmText="OK" type="success" />
      </SafeAreaView>
    );
  }

  if (id === 'terms') {
    const sections = [
      { title: 'Acceptance of Terms', text: 'By accessing CryptoVault, you agree to be bound by these Terms of Service.' },
      { title: 'Use of Service', text: 'CryptoVault provides cryptocurrency wallet and trading services. You must be at least 18 years old to use our services.' },
      { title: 'Account Security', text: 'You are responsible for maintaining the security of your account credentials and private keys.' },
      { title: 'Transactions', text: 'All cryptocurrency transactions are irreversible. Verify all details before confirming any transaction.' },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Terms of Service" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {sections.map((sec, i) => (
              <View key={i} style={s.policyCard}>
                <Text style={s.policyTitle}>{sec.title}</Text>
                <Text style={s.policyText}>{sec.text}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'privacy') {
    const sections = [
      { title: 'Information We Collect', text: 'We collect personal information you provide when creating an account, including name, email, and identification documents for KYC compliance.' },
      { title: 'How We Use Information', text: 'We use your information to provide services, comply with regulations, prevent fraud, and improve our platform.' },
      { title: 'Data Security', text: 'We employ industry-standard encryption and security measures to protect your personal data and assets.' },
      { title: 'Your Rights', text: 'You can access, update, or request deletion of your personal data by contacting our support team.' },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Privacy Policy" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {sections.map((sec, i) => (
              <View key={i} style={s.policyCard}>
                <Text style={s.policyTitle}>{sec.title}</Text>
                <Text style={s.policyText}>{sec.text}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'card') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Crypto Card" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            <View style={s.virtualCard}>
              <Text style={s.cardTitle}>CryptoVault Card</Text>
              <Text style={s.cardNumber}>•••• •••• •••• 4829</Text>
              <View style={s.cardBottom}>
                <Text style={s.cardName}>JOHN DOE</Text>
                <Text style={s.cardExpiry}>12/28</Text>
              </View>
            </View>
            <View style={s.cardActions}>
              <TouchableOpacity style={s.cardActionBtn} onPress={() => showConfirm('Card frozen successfully')}>
                <Lock size={20} color={colors.red} />
                <Text style={s.cardActionText}>Freeze Card</Text>
              </TouchableOpacity>
            </View>
            <Text style={s.sectionTitle}>Recent Transactions</Text>
            {[
              { name: 'Netflix', amount: '-$15.99', date: 'Today' },
              { name: 'Spotify', amount: '-$9.99', date: 'Yesterday' },
              { name: 'Top Up', amount: '+$50.00', date: '2 days ago' },
            ].map((tx, i) => (
              <View key={i} style={s.txRow}>
                <View>
                  <Text style={s.txName}>{tx.name}</Text>
                  <Text style={s.txDate}>{tx.date}</Text>
                </View>
                <Text style={[s.txAmount, tx.amount.startsWith('+') && { color: colors.green }]}>{tx.amount}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Card Frozen" message={confirmMessage} confirmText="OK" type="success" />
      </SafeAreaView>
    );
  }

  if (id === 'earn') {
    const plans = [
      { token: 'ETH', apy: '4.5%', lock: '30 days', min: '0.1 ETH' },
      { token: 'BTC', apy: '2.8%', lock: '90 days', min: '0.01 BTC' },
      { token: 'USDC', apy: '8.2%', lock: '60 days', min: '100 USDC' },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Earn" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {plans.map((p, i) => (
              <View key={i} style={s.earnCard}>
                <View style={s.earnHeader}>
                  <Text style={s.earnToken}>{p.token}</Text>
                  <Text style={s.earnApy}>{p.apy} APY</Text>
                </View>
                <View style={s.earnDetails}>
                  <Text style={s.earnLabel}>Lock: {p.lock}</Text>
                  <Text style={s.earnLabel}>Min: {p.min}</Text>
                </View>
                <TouchableOpacity style={s.earnBtn} onPress={() => showConfirm(`Stake ${p.min} ${p.token}?`)}>
                  <Text style={s.earnBtnText}>Start Earning</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Confirm Stake" message={confirmMessage} confirmText="Confirm" type="warning" />
      </SafeAreaView>
    );
  }

  if (id === 'recurring') {
    const buys = [
      { token: 'BTC', amount: '$100', freq: 'Weekly' },
      { token: 'ETH', amount: '$50', freq: 'Monthly' },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Recurring Buys" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {buys.map((b, i) => (
              <View key={i} style={s.recurringCard}>
                <View>
                  <Text style={s.recurringToken}>{b.amount} {b.token}</Text>
                  <Text style={s.recurringFreq}>{b.freq}</Text>
                </View>
                <TouchableOpacity onPress={() => showConfirm('Cancel recurring buy?')}>
                  <Text style={s.cancelText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={s.createBtn} onPress={() => showConfirm('Create new recurring buy')}>
              <Text style={s.createBtnText}>+ Create Recurring Buy</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Confirm" message={confirmMessage} confirmText="Confirm" type="warning" />
      </SafeAreaView>
    );
  }

  if (id === 'rewards') {
    const rewards = [
      { title: 'Welcome Bonus', amount: '10 USDC', claimed: false },
      { title: 'First Trade', amount: '5 USDC', claimed: true },
      { title: 'Referral Bonus', amount: '25 USDC', claimed: false },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Rewards" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {rewards.map((r, i) => (
              <View key={i} style={s.rewardCard}>
                <View>
                  <Text style={s.rewardTitle}>{r.title}</Text>
                  <Text style={s.rewardAmount}>{r.amount}</Text>
                </View>
                {r.claimed ? (
                  <Text style={s.claimedText}>Claimed</Text>
                ) : (
                  <TouchableOpacity style={s.claimBtn} onPress={() => showConfirm('Claim reward?')}>
                    <Text style={s.claimBtnText}>Claim</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Claim Reward" message={confirmMessage} confirmText="Claim" type="success" />
      </SafeAreaView>
    );
  }

  if (id === 'scan') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="QR Scanner" onBack={() => router.back()} />
          <View style={s.centerContent}>
            <View style={s.scanPlaceholder}>
              <ScanLine size={64} color={colors.iconMuted} />
              <Text style={s.scanText}>Camera access required</Text>
              <Text style={s.scanSubtext}>Point your camera at a QR code to scan</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (id === 'topup') {
    const amounts = ['$10', '$25', '$50', '$100'];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Mobile Top Up" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            <View style={s.card}>
              <Text style={s.fieldLabel}>Phone Number</Text>
              <View style={s.phoneRow}>
                <View style={s.phoneCode}>
                  <Text style={s.phoneCodeText}>+1</Text>
                </View>
                <TextInput style={s.phoneInput} placeholder="(555) 123-4567" placeholderTextColor={colors.muted} keyboardType="phone-pad" />
              </View>
            </View>
            <Text style={s.sectionTitle}>Select Amount</Text>
            <View style={s.amountGrid}>
              {amounts.map(a => (
                <TouchableOpacity key={a} style={s.amountOption}>
                  <Text style={s.amountText}>{a}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={s.sendBtn} onPress={() => showConfirm('Top up mobile?')}>
              <Text style={s.sendBtnText}>Top Up</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Confirm Top Up" message={confirmMessage} confirmText="Confirm" type="warning" />
      </SafeAreaView>
    );
  }

  if (id === 'stake') {
    const options = [
      { token: 'ETH', apy: '4.5%', lock: '30 days', icon: '🔒' },
      { token: 'SOL', apy: '6.8%', lock: '60 days', icon: '🔐' },
      { token: 'DOT', apy: '12.5%', lock: '90 days', icon: '🗝️' },
    ];
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Staking" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            {options.map((o, i) => (
              <View key={i} style={s.stakeCard}>
                <View style={s.stakeHeader}>
                  <Text style={s.stakeToken}>{o.token}</Text>
                  <Text style={s.stakeApy}>{o.apy}</Text>
                </View>
                <Text style={s.stakeLock}>Lock period: {o.lock}</Text>
                <TouchableOpacity style={s.stakeBtn} onPress={() => showConfirm(`Stake ${o.token}?`)}>
                  <Text style={s.stakeBtnText}>Stake Now</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Confirm Stake" message={confirmMessage} confirmText="Confirm" type="warning" />
      </SafeAreaView>
    );
  }

  if (id === 'security') {
    return (
      <SafeAreaView style={s.container}>
        <View style={s.content}>
          <Header title="Security" onBack={() => router.back()} />
          <ScrollView style={s.scroll}>
            <View style={s.card}>
              <TouchableOpacity style={s.securityRow} onPress={() => setNetworkSheet(true)}>
                <View style={s.securityLeft}>
                  <Shield size={20} color={colors.accent} />
                  <Text style={s.securityLabel}>Two-Factor Auth</Text>
                </View>
                <Switch value={twoFaEnabled} onValueChange={setTwoFaEnabled} trackColor={{ false: colors.border, true: colors.accent }} thumbColor={twoFaEnabled ? colors.bg : colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={s.card} onPress={() => showConfirm('Change password')}>
              <View style={s.securityRow}>
                <View style={s.securityLeft}>
                  <Lock size={20} color={colors.blue} />
                  <Text style={s.securityLabel}>Change Password</Text>
                </View>
                <ChevronRight size={18} color={colors.iconMuted} />
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={s.card}>
              <View style={s.securityRow}>
                <View style={s.securityLeft}>
                  <History size={20} color={colors.green} />
                  <Text style={s.securityLabel}>Login History</Text>
                </View>
                <ChevronRight size={18} color={colors.iconMuted} />
              </View>
            </TouchableOpacity>
            <BottomSheet visible={networkSheet} onClose={() => setNetworkSheet(false)} title="2FA Method">
              <TouchableOpacity style={s.sheetOption} onPress={() => { setTwoFaEnabled(!twoFaEnabled); setNetworkSheet(false); }}>
                <Text style={s.sheetOptionText}>Authenticator App</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.sheetOption} onPress={() => { setTwoFaEnabled(!twoFaEnabled); setNetworkSheet(false); }}>
                <Text style={s.sheetOptionText}>SMS Verification</Text>
              </TouchableOpacity>
            </BottomSheet>
          </ScrollView>
        </View>
        <ConfirmModal visible={confirmVisible} onClose={() => setConfirmVisible(false)} onConfirm={() => setConfirmVisible(false)} title="Security" message={confirmMessage} confirmText="OK" type="success" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <Header title={getTitle()} onBack={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}
