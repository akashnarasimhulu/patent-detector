# PatentBlock - Quick Start Guide

## 5-Minute Setup

### Step 1: Clone & Install (1 min)
```bash
# Clone the repository
git clone https://github.com/your-username/patentblock.git
cd patentblock

# Install dependencies
npm install
```

### Step 2: Environment Setup (1 min)
```bash
# Copy environment template
cp .env.example .env.local

# Note: The app works without API keys using Vercel AI Gateway by default
# To use custom API keys, add them to .env.local
```

### Step 3: Start Development Server (1 min)
```bash
# Start the development server
npm run dev

# Open browser: http://localhost:3000
```

### Step 4: Test the App (2 min)
1. **Visit Landing Page**: See hero, features, and ML algorithms explained
2. **Go to Dashboard**: Click "Launch App" or navigate to `/dashboard`
3. **Upload an Idea**: 
   - Click "New Idea"
   - Enter title and description
   - Click "Analyze with AI"
4. **View ML Analysis**: See 6 different similarity metrics and composite score
5. **Review Risk Assessment**: Get risk level (low/medium/high/critical)
6. **Save Idea**: Click "Save & Protect Idea" to add to registry

## Deploy to Vercel (1 minute)

```bash
# Push to GitHub
git push origin main

# Go to vercel.com and connect your GitHub repo
# Or deploy from CLI:
npm install -g vercel
vercel
```

## Project Structure At-a-Glance

```
app/
├── page.tsx              ← Landing page
├── dashboard/page.tsx    ← Main app dashboard
├── profile/page.tsx      ← User profile
└── api/                  ← Backend API routes

components/
├── IdeaUploadForm.tsx    ← Idea creation form
└── IdeaCard.tsx          ← Idea display card

lib/
└── blockchain.ts         ← Blockchain utilities

contracts/
└── PatentBlock.sol       ← Smart contract
```

## Key URLs

- **Home**: http://localhost:3000/
- **Dashboard**: http://localhost:3000/dashboard
- **Profile**: http://localhost:3000/profile
- **API Health**: http://localhost:3000/api/auth/me

## What You Can Do

### Create an Idea
1. Go to `/dashboard`
2. Click "New Idea"
3. Fill form and submit
4. Wait for AI analysis (simulated 2s)
5. Register on blockchain

### View Ideas
1. Dashboard shows all ideas
2. Click on any idea for details
3. View blockchain proof and certificate
4. Copy transaction hash
5. Download proof certificate

### Connect Wallet
1. Go to `/profile`
2. Click "Connect MetaMask"
3. Approve connection in MetaMask
4. See wallet address in profile

### Manage Account
1. View account information
2. Update profile settings
3. Manage wallet connection
4. View statistics

## API Endpoints

```bash
# Authentication
curl http://localhost:3000/api/auth/me
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'

# AI Analysis
curl -X POST http://localhost:3000/api/analyze-similarity \
  -H "Content-Type: application/json" \
  -d '{
    "title":"My Idea",
    "description":"Description here",
    "details":"Technical details"
  }'

# Blockchain Registration
curl -X POST http://localhost:3000/api/register-blockchain \
  -H "Content-Type: application/json" \
  -d '{
    "title":"My Idea",
    "description":"Description",
    "similarity":12
  }'
```

## Smart Contracts (Advanced)

### Compile
```bash
npx hardhat compile
```

### Deploy to Testnet
```bash
# Set PRIVATE_KEY in .env.local
npx hardhat run scripts/deploy.ts --network sepolia
```

### Run Tests
```bash
npx hardhat test
```

## Customization

### Change Theme Colors
Edit `/app/globals.css`:
```css
:root {
  --primary: oklch(0.5 0.15 260);  /* Your color */
  --accent: oklch(0.55 0.18 260);
  /* ... more colors ... */
}
```

### Update Copy/Text
- Landing page: `/app/page.tsx`
- Dashboard: `/app/dashboard/page.tsx`
- Components: `/components/*.tsx`

### Add Features
- New page: `app/[slug]/page.tsx`
- New API: `app/api/[route]/route.ts`
- New component: `components/YourComponent.tsx`

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Environment Variables Not Loading
```bash
# Restart dev server after changing .env.local
# Kill process (Ctrl+C) and run: npm run dev
```

### MetaMask Connection Fails
- Make sure MetaMask extension is installed
- Check browser console for errors
- Try in a different browser

## Production Checklist

Before deploying to production:

- [ ] Add real OpenAI API key (if using custom)
- [ ] Set up PostgreSQL database
- [ ] Configure Supabase or database provider
- [ ] Set up authentication properly
- [ ] Deploy smart contracts to Ethereum mainnet
- [ ] Configure environment variables
- [ ] Set up domain and SSL
- [ ] Enable rate limiting
- [ ] Add CORS restrictions
- [ ] Set up monitoring/logging
- [ ] Configure email service
- [ ] Add analytics
- [ ] Create privacy policy
- [ ] Create terms of service

## Next Steps

1. **Read Full Documentation**: See `README.md`
2. **Hackathon Guide**: See `HACKATHON_GUIDE.md`
3. **Customize Design**: Update colors and fonts
4. **Add Features**: Implement premium features
5. **Deploy**: Push to production on Vercel
6. **Scale**: Add database and expand

## Need Help?

- **Documentation**: Read `README.md`
- **Code Issues**: Check `HACKATHON_GUIDE.md`
- **Component Guide**: See `components/` folder
- **API Routes**: See `app/api/` folder
- **Smart Contracts**: See `contracts/` folder

## Quick Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter
npm run type-check   # Check TypeScript types
npx hardhat compile  # Compile contracts
npx hardhat test     # Test contracts
```

## Success Criteria ✅

You'll know it's working when:
- [ ] Landing page loads with animations
- [ ] Dashboard shows sample ideas
- [ ] Can upload and analyze new idea
- [ ] AI returns similarity score
- [ ] Idea registers on "blockchain" (simulated)
- [ ] Profile page loads
- [ ] MetaMask connection works
- [ ] All links navigate correctly

Enjoy building with PatentBlock! 🚀
