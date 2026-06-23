# CryptoVault Server

Express + TypeScript API server for the CryptoVault crypto wallet app.

## Tech Stack
- **Express** — HTTP server
- **TypeScript** — Type safety
- **Supabase** — Database + Auth
- **CoinGecko API** — Live crypto prices
- **NodeCache** — In-memory caching (60s prices, 120s markets, 300s news)

## Project Structure

```
server/
├── src/
│   ├── index.ts              # Entry point
│   ├── middleware/
│   │   └── auth.ts           # JWT verification middleware
│   ├── routes/
│   │   ├── coins.ts          # /api/coins — prices, markets, detail, trending
│   │   ├── portfolio.ts      # /api/portfolio — user holdings CRUD
│   │   ├── transactions.ts   # /api/transactions — transaction history
│   │   ├── watchlist.ts      # /api/watchlist — saved coins
│   │   ├── alerts.ts         # /api/alerts — price alerts
│   │   ├── recurring.ts      # /api/recurring — recurring buys
│   │   ├── news.ts           # /api/news — crypto news feed
│   │   ├── notifications.ts  # /api/notifications — in-app notifications
│   │   └── profile.ts        # /api/profile — user profile
│   └── services/
│       ├── coingecko.ts      # CoinGecko API client with caching
│       ├── supabase.ts       # Supabase client + DB operations
│       └── cache.ts          # TTL cache service
├── package.json
├── tsconfig.json
└── .env.example
```

## API Routes

### Public (no auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/coins?ids=bitcoin,ethereum` | Get prices for coins |
| GET | `/api/coins/markets?page=1&per_page=20` | Market data with pagination |
| GET | `/api/coins/:id` | Single coin detail |
| GET | `/api/coins/trending` | Trending coins |
| GET | `/api/coins/global` | Global market data |

### Protected (requires `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/portfolio` | Get user holdings |
| POST | `/api/portfolio` | Add/update holding |
| DELETE | `/api/portfolio/:coinId` | Remove holding |
| GET | `/api/transactions?limit=50&offset=0` | Get transactions |
| POST | `/api/transactions` | Create transaction |
| GET | `/api/watchlist` | Get watchlist |
| POST | `/api/watchlist` | Add to watchlist |
| DELETE | `/api/watchlist/:coinId` | Remove from watchlist |
| GET | `/api/alerts` | Get price alerts |
| POST | `/api/alerts` | Create price alert |
| DELETE | `/api/alerts/:alertId` | Delete price alert |
| GET | `/api/recurring` | Get recurring buys |
| POST | `/api/recurring` | Create recurring buy |
| PATCH | `/api/recurring/:id` | Update recurring buy |
| DELETE | `/api/recurring/:id` | Delete recurring buy |
| GET | `/api/news` | Get crypto news |
| GET | `/api/notifications` | Get notifications |
| PATCH | `/api/notifications/:id/read` | Mark as read |
| PATCH | `/api/notifications/read-all` | Mark all as read |
| GET | `/api/profile` | Get user profile |
| PATCH | `/api/profile` | Update profile |

## Local Development

```bash
# 1. Install dependencies
cd server
npm install

# 2. Copy env file and fill in values
cp .env.example .env

# 3. Start dev server
npm run dev

# Server runs on http://localhost:3000
```

## Deploy to Railway

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub

### Step 2: Create New Project
1. Click **New Project**
2. Select **Deploy from GitHub repo**
3. Select your repo
4. Railway auto-detects the `server/` directory — set the **Root Directory** to `server`

### Step 3: Add Environment Variables
Go to the **Variables** tab and add:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

**How to get these:**
- `SUPABASE_URL`: Supabase Dashboard → Settings → API → Project URL
- `SUPABASE_SERVICE_KEY`: Supabase Dashboard → Settings → API → service_role secret (keep this private!)

### Step 4: Deploy
1. Railway auto-deploys on every push to `main`
2. After deploy, Railway gives you a public URL like `https://your-app.up.railway.app`
3. Test it: `curl https://your-app.up.railway.app/health`

### Step 5: Update Mobile App
In your app's `.env`:
```
EXPO_PUBLIC_API_URL=https://your-app.up.railway.app
```

## Deploy to Render (Alternative)

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub

### Step 2: Create Web Service
1. Click **New** → **Web Service**
2. Connect your GitHub repo
3. Settings:
   - **Root Directory:** `server`
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`

### Step 3: Add Environment Variables
Same as Railway — add `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`

### Step 4: Deploy
Click **Create Web Service** — Render auto-deploys

## Health Check

```bash
curl http://localhost:3000/health
# {"status":"ok","timestamp":"2024-01-01T00:00:00.000Z"}
```

## Rate Limiting
- 60 requests per minute per IP
- Returns `429 Too Many Requests` when exceeded

## Caching
| Data | TTL |
|------|-----|
| Prices | 60 seconds |
| Market data | 120 seconds |
| News | 300 seconds |
| Trending | 300 seconds |
