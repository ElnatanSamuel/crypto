import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as cg from '../services/coingecko';
import * as db from '../services/supabase';

const router = Router();

// GET /api/coins/prices - get prices for multiple coins
router.get('/prices', async (req: AuthRequest, res: Response) => {
  try {
    const ids = (req.query.ids as string) || 'bitcoin,ethereum,solana';
    const idList = ids.split(',').map(cg.mapCoinGeckoId);
    const data = await cg.getPrices(idList);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/coins/markets - market data with pagination
router.get('/markets', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const perPage = parseInt(req.query.per_page as string) || 20;
    const order = (req.query.order as string) || 'market_cap_desc';
    const data = await cg.getMarketData(page, perPage, order);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/coins/:id - single coin detail
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const coinId = cg.mapCoinGeckoId(req.params.id);
    const data = await cg.getCoinDetail(coinId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/coins/trending - trending coins
router.get('/trending', async (req: AuthRequest, res: Response) => {
  try {
    const data = await cg.getTrending();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/coins/global - global market data
router.get('/global', async (req: AuthRequest, res: Response) => {
  try {
    const data = await cg.getGlobalData();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
