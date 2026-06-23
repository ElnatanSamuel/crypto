# CryptoVault

A full-stack React Native crypto wallet app with live prices, portfolio tracking, transactions, and more.

## Tech Stack

| Layer | Tech |
|-------|------|
| Mobile | React Native + Expo SDK 56 |
| Routing | Expo Router v56 |
| Auth | Supabase Auth |
| Database | Supabase (PostgreSQL) |
| API Server | Express + TypeScript (Railway) |
| Crypto Data | CoinGecko API (free tier) |
| News | CryptoPanic API (free tier) |
| UI | Custom components + lucide-react-native |

## Project Structure

```
crypto-agent-app/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Login, Signup
│   ├── (tabs)/            # Home, Send, Portfolio, History, Settings
│   ├── (modals)/          # Card, Earn, Swap, Buy, etc.
│   ├── services/          # API client
│   ├── hooks/             # Data hooks
│   └── context/           # Auth context
├── components/            # Shared components
│   ├── theme.tsx          # Dark/light theme
│   ├── ConfirmModal.tsx   # Custom alert dialog
│   ├── BottomSheet.tsx    # Slide-up modal
│   ├── Keypad.tsx         # PIN entry
│   ├── MiniChart.tsx      # SVG sparkline chart
│   └── TokenSelector.tsx  # Coin picker dropdown
├── constants/             # Mock data
├── server/                # Express API server
│   └── src/
│       ├── routes/        # API routes
│       ├── services/      # CoinGecko, Supabase, Cache
│       └── middleware/     # Auth middleware
└── supabase/              # SQL migrations
```

---

## Step-by-Step Deployment

### STEP 1: Create Supabase Project (Database + Auth)

1. Go to [supabase.com](https://supabase.com) and sign up
2. Click **New Project**
3. Fill in:
   - **Project name:** `cryptovault`
   - **Database password:** (save this somewhere safe)
   - **Region:** Choose closest to your users
4. Wait for project to create (~2 minutes)
5. Go to **SQL Editor** in the dashboard
6. Copy the contents of `supabase/migrations/001_initial.sql` and paste it into the SQL Editor
7. Click **Run** — this creates all 7 tables with RLS policies
8. Go to **Settings** → **API** and copy:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public key** (starts with `eyJ...`)
   - **service_role secret** (starts with `eyJ...` — keep this private!)

**Save these values — you'll need them for both the server and mobile app.**

---

### STEP 2: Deploy the API Server to Railway

1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your `crypto-agent-app` repo
4. Railway will ask for **Root Directory** — set it to `server`
5. Go to the **Variables** tab and add these environment variables:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
PORT=3000
```

6. Railway will auto-deploy. Wait for the build to finish
7. Go to **Settings** → **Networking** → **Generate Domain** to get your public URL
8. It will look like `https://cryptovault-server.up.railway.app`
9. Test it:

```bash
curl https://cryptovault-server.up.railway.app/health
# Should return: {"status":"ok","timestamp":"..."}
```

**Save your Railway URL — you'll need it for the mobile app.**

---

### STEP 3: Configure the Mobile App

1. Create a `.env` file in the project root:

```bash
# Supabase (from Step 1)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# API Server (from Step 2)
EXPO_PUBLIC_API_URL=https://cryptovault-server.up.railway.app
```

2. Install dependencies:

```bash
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage
```

3. Start the app:

```bash
npx expo start
```

4. Scan the QR code with Expo Go on your phone, or press `i` for iOS simulator / `a` for Android emulator

---

### STEP 4: Test the Full Flow

1. **Sign Up** — creates a new Supabase user + auto-creates profile
2. **Login** — authenticates with Supabase, stores JWT
3. **Home Screen** — pulls live prices from CoinGecko via your Railway server
4. **History** — shows transactions from Supabase database
5. **Settings** — shows your real email, logout works

---

## Optional: Deploy Mobile App to Expo

### EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

### Expo Go (Development Only)
```bash
npx expo start
```
Scan the QR code with Expo Go app.

---

## Optional: Set Up CryptoPanic News Feed

1. Go to [cryptopanic.com](https://cryptopanic.com) and create a free account
2. Get your API token from the dashboard
3. Add it to Railway environment variables:

```
CRYPTOPANIC_TOKEN=your-token-here
```

Without this, the news feed returns fallback mock data.

---

## Environment Variables Reference

### Mobile App (`.env` in project root)
| Variable | Where to get it |
|----------|----------------|
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API → anon public |
| `EXPO_PUBLIC_API_URL` | Railway → Settings → Networking → Domain |

### Server (Railway Variables)
| Variable | Where to get it |
|----------|----------------|
| `SUPABASE_URL` | Supabase → Settings → API → Project URL |
| `SUPABASE_SERVICE_KEY` | Supabase → Settings → API → service_role secret |
| `PORT` | Set to `3000` |
| `CRYPTOPANIC_TOKEN` | CryptoPanic → Dashboard (optional) |

---

## Available Scripts

### Mobile App
```bash
npx expo start          # Start dev server
npx expo start --ios    # Start on iOS simulator
npx expo start --android # Start on Android emulator
npx tsc --noEmit        # Type check
```

### Server
```bash
cd server
npm install             # Install dependencies
npm run dev             # Start dev server (with hot reload)
npm run build           # Build for production
npm start               # Start production server
npx tsc --noEmit        # Type check
```
