import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/recurring
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const buys = await db.getRecurringBuys(req.userId!);
    res.json(buys);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/recurring
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { coin_id, symbol, amount, frequency, next_buy_date } = req.body;
    if (!coin_id || !symbol || !amount || !frequency || !next_buy_date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    if (!['daily', 'weekly', 'biweekly', 'monthly'].includes(frequency)) {
      return res.status(400).json({ error: 'Invalid frequency' });
    }
    const buy = await db.createRecurringBuy(req.userId!, { coin_id, symbol, amount, frequency, next_buy_date });
    res.json(buy);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/recurring/:id
router.patch('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const buy = await db.updateRecurringBuy(req.userId!, req.params.id, req.body);
    res.json(buy);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/recurring/:id
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    await db.deleteRecurringBuy(req.userId!, req.params.id);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
