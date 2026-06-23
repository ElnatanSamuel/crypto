export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  balance: number;
  value: number;
  color: string;
  sparkline: number[];
}

export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap';
  asset: string;
  amount: string;
  value: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  address?: string;
}

const genSparkline = (trend: 'up' | 'down' | 'flat'): number[] => {
  const points: number[] = [];
  let base = 50 + Math.random() * 30;
  for (let i = 0; i < 24; i++) {
    const change = trend === 'up' ? Math.random() * 4 - 1 : trend === 'down' ? Math.random() * 4 - 3 : Math.random() * 4 - 2;
    base = Math.max(20, Math.min(80, base + change));
    points.push(base);
  }
  return points;
};

export const MOCK_ASSETS: CryptoAsset[] = [
  {
    id: '1',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67432.18,
    change24h: 2.34,
    balance: 0.8472,
    value: 57134.52,
    color: '#f7931a',
    sparkline: genSparkline('up'),
  },
  {
    id: '2',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3521.47,
    change24h: -1.12,
    balance: 4.2156,
    value: 14843.92,
    color: '#627eea',
    sparkline: genSparkline('down'),
  },
  {
    id: '3',
    symbol: 'SOL',
    name: 'Solana',
    price: 178.93,
    change24h: 5.67,
    balance: 42.8,
    value: 7658.21,
    color: '#00d18c',
    sparkline: genSparkline('up'),
  },
  {
    id: '4',
    symbol: 'ARB',
    name: 'Arbitrum',
    price: 1.23,
    change24h: -0.45,
    balance: 2500,
    value: 3075.0,
    color: '#28a0f0',
    sparkline: genSparkline('flat'),
  },
  {
    id: '5',
    symbol: 'USDC',
    name: 'USD Coin',
    price: 1.0,
    change24h: 0.01,
    balance: 5420.88,
    value: 5420.88,
    color: '#2775ca',
    sparkline: genSparkline('flat'),
  },
  {
    id: '6',
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: 0.1523,
    change24h: 12.45,
    balance: 15000,
    value: 2284.5,
    color: '#c3a634',
    sparkline: genSparkline('up'),
  },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'receive', asset: 'ETH', amount: '+0.5', value: '$1,760.74', date: 'Today, 14:22', status: 'completed', address: '0x3f...8a2c' },
  { id: '2', type: 'send', asset: 'USDC', amount: '-2,000', value: '$2,000.00', date: 'Today, 11:05', status: 'completed', address: '0x7b...1d4e' },
  { id: '3', type: 'swap', asset: 'SOL', amount: '+12.5', value: '$2,236.63', date: 'Yesterday, 18:30', status: 'completed' },
  { id: '4', type: 'receive', asset: 'BTC', amount: '+0.025', value: '$1,685.80', date: 'Yesterday, 09:15', status: 'completed', address: 'bc1q...x9m2' },
  { id: '5', type: 'send', asset: 'ETH', amount: '-1.2', value: '$4,225.76', date: 'Jun 18, 16:45', status: 'completed', address: '0x9c...2f7a' },
  { id: '6', type: 'swap', asset: 'ARB', amount: '+500', value: '$615.00', date: 'Jun 17, 12:00', status: 'completed' },
  { id: '7', type: 'send', asset: 'DOGE', amount: '-5000', value: '$761.50', date: 'Jun 16, 08:22', status: 'completed', address: 'DFJ...4k2n' },
];
