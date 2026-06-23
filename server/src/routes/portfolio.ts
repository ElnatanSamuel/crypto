import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/portfolio - get user holdings with current prices
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const holdings = await db.getHoldings(req.userId!);
    res.json(holdings);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/portfolio - add or update a holding
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { coin_id, symbol, name, amount, avg_buy_price } = req.body;
    if (!coin_id || !symbol || !name || amount === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const holding = await db.upsertHolding(req.userId!, {
      coin_id, symbol, name, amount, avg_buy_price: avg_buy_price || 0,
    });
    res.json(holding);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/portfolio/:coinId - remove a holding
router.delete('/:coinId', async (req: AuthRequest, res: Response) => {
  try {
    await db.deleteHolding(req.userId!, req.params.coinId);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
