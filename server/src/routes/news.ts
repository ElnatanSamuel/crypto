import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';
import { newsCache } from '../services/cache';

const router = Router();

const CRYPTOPANIC_URL = 'https://cryptopanic.com/api/free/v1/posts/?auth_token=&public=true&kind=news';

// GET /api/news - crypto news feed
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const cached = newsCache.get('news');
    if (cached) return res.json(cached);

    const token = process.env.CRYPTOPANIC_TOKEN;
    let url = CRYPTOPANIC_URL;
    if (token) {
      url = `https://cryptopanic.com/api/free/v1/posts/?auth_token=${token}&public=true&kind=news`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      // Fallback: return mock news if API fails
      return res.json([
        { id: '1', title: 'Bitcoin Reaches New All-Time High', source: 'CryptoNews', published_at: new Date().toISOString(), url: '#', currencies: [{ code: 'BTC' }] },
        { id: '2', title: 'Ethereum 2.0 Update Progresses', source: 'BlockFeed', published_at: new Date().toISOString(), url: '#', currencies: [{ code: 'ETH' }] },
        { id: '3', title: 'Solana Ecosystem Growth Continues', source: 'DeFi Daily', published_at: new Date().toISOString(), url: '#', currencies: [{ code: 'SOL' }] },
      ]);
    }

    const data: any = await response.json();
    newsCache.set('news', data.results || data);
    res.json(data.results || data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
