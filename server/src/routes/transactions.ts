import { Router, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as db from '../services/supabase';

const router = Router();

// GET /api/transactions - get user transactions
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 50;
    const offset = parseInt(req.query.offset as string) || 0;
    const transactions = await db.getTransactions(req.userId!, limit, offset);
    res.json(transactions);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/transactions - create a new transaction
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { type, coin_id, symbol, amount, price, value, from_coin, to_coin, from_amount, to_amount, address } = req.body;
    if (!type || !coin_id || !symbol || amount === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const transaction = await db.createTransaction(req.userId!, {
      type, coin_id, symbol, amount, price: price || 0, value: value || 0,
      from_coin, to_coin, from_amount, to_amount, address: address || '',
      status: 'completed',
    });

    // Create notification
    await db.createNotification(req.userId!, {
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} ${symbol}`,
      message: `${type === 'receive' ? 'Received' : type === 'send' ? 'Sent' : type === 'swap' ? 'Swapped' : type === 'buy' ? 'Bought' : 'Sold'} ${amount} ${symbol}`,
      type: 'transaction',
      data: { transaction_id: transaction.id },
    });

    res.json(transaction);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
