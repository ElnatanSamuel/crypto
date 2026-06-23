import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { authMiddleware } from './middleware/auth';
import coinsRouter from './routes/coins';
import portfolioRouter from './routes/portfolio';
import transactionsRouter from './routes/transactions';
import watchlistRouter from './routes/watchlist';
import alertsRouter from './routes/alerts';
import recurringRouter from './routes/recurring';
import newsRouter from './routes/news';
import notificationsRouter from './routes/notifications';
import profileRouter from './routes/profile';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { error: 'Too many requests, please try again later' },
});
app.use('/api', limiter);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Public routes (no auth needed)
app.use('/api/coins', coinsRouter);

// Authenticated routes
app.use('/api/portfolio', authMiddleware, portfolioRouter);
app.use('/api/transactions', authMiddleware, transactionsRouter);
app.use('/api/watchlist', authMiddleware, watchlistRouter);
app.use('/api/alerts', authMiddleware, alertsRouter);
app.use('/api/recurring', authMiddleware, recurringRouter);
app.use('/api/news', authMiddleware, newsRouter);
app.use('/api/notifications', authMiddleware, notificationsRouter);
app.use('/api/profile', authMiddleware, profileRouter);

// Error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`CryptoVault API running on port ${PORT}`);
});

export default app;
