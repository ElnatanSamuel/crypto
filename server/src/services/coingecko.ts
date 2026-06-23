import { priceCache, marketCache, trendingCache, newsCache } from './cache';

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';

const COIN_MAP: Record<string, string> = {
  bitcoin: 'bitcoin',
  ethereum: 'ethereum',
  solana: 'solana',
  polkadot: 'polkadot',
  cardano: 'cardano',
  'avalanche-2': 'avalanche-2',
  dogecoin: 'dogecoin',
  'usd-coin': 'usd-coin',
  tether: 'tether',
  binancecoin: 'binancecoin',
  ripple: 'ripple',
  tron: 'tron',
  chainlink: 'chainlink',
  'matic-network': 'matic-network',
  litecoin: 'litecoin',
};

async function fetchWithRetry(url: string, retries = 2): Promise<any> {
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) {
        const wait = Math.pow(2, i) * 2000;
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
      if (!res.ok) throw new Error(`CoinGecko ${res.status}`);
      return await res.json();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
}

export async function getPrices(ids: string[]) {
  const key = `prices:${ids.sort().join(',')}`;
  const cached = priceCache.get(key);
  if (cached) return cached;

  const idStr = ids.join(',');
  const data = await fetchWithRetry(
    `${COINGECKO_BASE}/simple/price?ids=${idStr}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
  );
  priceCache.set(key, data);
  return data;
}

export async function getMarketData(page = 1, perPage = 20, order = 'market_cap_desc') {
  const key = `market:${page}:${perPage}:${order}`;
  const cached = marketCache.get(key);
  if (cached) return cached;

  const data = await fetchWithRetry(
    `${COINGECKO_BASE}/coins/markets?vs_currency=usd&order=${order}&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h,24h,7d`
  );
  marketCache.set(key, data);
  return data;
}

export async function getCoinDetail(id: string) {
  const key = `coin:${id}`;
  const cached = marketCache.get(key);
  if (cached) return cached;

  const data = await fetchWithRetry(
    `${COINGECKO_BASE}/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`
  );
  marketCache.set(key, data);
  return data;
}

export async function getTrending() {
  const key = 'trending';
  const cached = trendingCache.get(key);
  if (cached) return cached;

  const data = await fetchWithRetry(`${COINGECKO_BASE}/search/trending`);
  trendingCache.set(key, data);
  return data;
}

export async function getGlobalData() {
  const key = 'global';
  const cached = marketCache.get(key);
  if (cached) return cached;

  const data = await fetchWithRetry(`${COINGECKO_BASE}/global`);
  marketCache.set(key, data);
  return data;
}

export function mapCoinGeckoId(internalId: string): string {
  return COIN_MAP[internalId] || internalId;
}

export function getCoinIds(): string[] {
  return Object.keys(COIN_MAP);
}
