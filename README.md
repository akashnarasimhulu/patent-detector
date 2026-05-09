# PatentBlock - ML-Powered IP Protection Platform

An intelligent intellectual property protection system that uses advanced machine learning algorithms for similarity detection, idea analysis, and originality assessment.

## Features

- **Advanced ML-Based Similarity Detection** - 6 different algorithms for comprehensive analysis
- **Composite Scoring** - Multi-algorithm approach (TF-IDF, Cosine, Jaccard, N-gram, Semantic, Levenshtein)
- **Real-Time Risk Assessment** - Instant plagiarism risk evaluation with detailed metrics
- **AI-Powered Insights** - LLM-generated recommendations for idea improvement
- **Persistent Idea Registry** - Secure storage and retrieval of protected ideas
- **Global Accessibility** - Low-cost, borderless IP protection for students, startups, and researchers

## Tech Stack

### Frontend
- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **State Management**: React Context API
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js (API Routes in Next.js)
- **AI Integration**: Vercel AI SDK (OpenAI GPT models for insights)
- **ML Algorithms**: Custom implementation of 6 similarity detection algorithms
- **Authentication**: Custom auth with JWT (production-ready structure)

### Machine Learning Algorithms
- **TF-IDF** - Term Frequency-Inverse Document Frequency weighting
- **Cosine Similarity** - Vector-space similarity measurement
- **Jaccard Similarity** - Set-based overlap detection
- **N-gram Analysis** - Sequence pattern matching
- **Semantic Analysis** - Keyword extraction and concept mapping
- **Levenshtein Distance** - Edit distance calculation

### Database (Optional - For Production)
- Recommended: PostgreSQL (Neon, Supabase, or AWS Aurora)
- In-memory storage for demo

## Project Structure

```
patentblock/
├── app/
│   ├── page.tsx                    # Landing page with features
│   ├── layout.tsx                  # Root layout with auth provider
│   ├── globals.css                 # Theme and design tokens
│   ├── dashboard/
│   │   ├── page.tsx               # Dashboard with idea management
│   │   ├── loading.tsx            # Loading skeleton
│   │   └── [id]/page.tsx          # Idea detail page
│   ├── profile/
│   │   └── page.tsx               # User profile and ML metrics
│   ├── providers.tsx              # Auth context provider
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts
│       │   ├── signup/route.ts
│       │   ├── logout/route.ts
│       │   └── me/route.ts
│       └── analyze-similarity/route.ts    # ML-based similarity analysis
├── components/
│   ├── IdeaUploadForm.tsx         # Multi-step form with ML results
│   └── IdeaCard.tsx               # Idea display card
├── hooks/
│   └── useAuth.ts                 # Authentication hook
├── lib/
│   ├── ml-algorithms.ts           # 6 ML algorithms for similarity detection
│   └── utils.ts                   # Helper functions
└── README.md
```

## Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/patentblock.git
cd patentblock

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add your API keys
# NEXT_PUBLIC_OPENAI_API_KEY=your_key_here (uses AI Gateway by default)
```

### Development

```bash
# Start development server
npm run dev

# Navigate to http://localhost:3000
```

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm run start
```

## Usage

### 1. Landing Page
- View platform features and benefits
- Learn about ML algorithms and risk assessment
- Access CTA buttons to launch the app

### 2. Authentication
- Sign up with email and password
- Log in to access dashboard
- View ML-powered metrics and analysis on profile

### 3. Dashboard
- Create new ideas with title, description, and technical details
- ML algorithms analyze idea for similarity
- Review detailed analysis with 6 different metrics
- Save and protect ideas in the registry
- Manage existing ideas and view analysis history

### 4. ML Analysis Results
When you upload an idea, PatentBlock performs:
- **Cosine Similarity** - Semantic relationship measurement
- **Jaccard Similarity** - Term overlap detection
- **N-gram Analysis** - Pattern matching
- **Semantic Similarity** - Concept extraction
- **Levenshtein Distance** - String similarity
- **Composite Score** - Weighted combination of all metrics

Risk levels are assigned based on composite score:
- **Low Risk** (0-20%) - Proceed with patent filing
- **Medium Risk** (20-40%) - Consider addressing similarities
- **High Risk** (40-60%) - Significant modifications recommended
- **Critical Risk** (60%+) - Idea too similar to existing ones

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### ML Analysis
- `POST /api/analyze-similarity` - Comprehensive ML-based similarity analysis
  - Request: `{ title, description, details }`
  - Response: `{ mlAnalysis, aiInsights, recommendation, timestamp }`
  - ML Analysis includes:
    - `cosineSimilarity` - Percentage (0-100)
    - `jaccardSimilarity` - Percentage (0-100)
    - `ngramSimilarity` - Percentage (0-100)
    - `semanticSimilarity` - Percentage (0-100)
    - `levenshteinSimilarity` - Percentage (0-100)
    - `compositeScore` - Weighted combination (0-100)
    - `riskLevel` - 'low' | 'medium' | 'high' | 'critical'
    - `riskDescription` - Human-readable assessment

## Environment Variables

```env
# AI/LLM (Optional - defaults to Vercel AI Gateway)
# Uses Vercel AI Gateway for LLM insights
NEXT_PUBLIC_OPENAI_API_KEY=sk-...

# Database (Optional - for production)
DATABASE_URL=postgresql://...
```

## Security Considerations

### Current Implementation
- Client-side authentication (mock for demo)
- CORS-enabled API routes
- Input validation on API endpoints

### Production Recommendations
1. **Database**: Implement proper user/idea storage with encryption
2. **Authentication**: Use Auth.js or Supabase Auth with secure sessions
3. **Blockchain**: Use real smart contract addresses and network RPCs
4. **API Security**: Add rate limiting, CORS restrictions, API key validation
5. **Wallet Security**: Implement MetaMask injection detection and signature verification
6. **Data Privacy**: Encrypt sensitive idea details before blockchain storage
7. **IPFS**: Store full technical details on IPFS, only hash on-chain

## Deployment

### Vercel
```bash
# Deploy to Vercel
npm run deploy
# or
vercel deploy
```

### Docker (Optional)
```bash
# Build Docker image
docker build -t patentblock .

# Run container
docker run -p 3000:3000 patentblock
```

## Testing

```bash
# Run tests (setup required)
npm run test

# Run smart contract tests
npx hardhat test
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

- Documentation: [PatentBlock Docs](https://docs.patentblock.io)
- Discord Community: [Join Discord](https://discord.gg/patentblock)
- Email Support: support@patentblock.io
- GitHub Issues: [Report Issues](https://github.com/patentblock/issues)

## Roadmap

- [ ] PostgreSQL database integration for production
- [ ] Advanced NLP models (BERT, GPT embeddings)
- [ ] Patent database integration for real comparison
- [ ] Collaboration features for team ideas
- [ ] Detailed analytics dashboard with metrics
- [ ] Export analysis reports as PDF
- [ ] Idea versioning and evolution tracking
- [ ] Community marketplace for idea licensing
- [ ] Mobile application
- [ ] Real-time collaborative analysis

## Acknowledgments

- Built with Next.js 16 and shadcn/ui
- ML algorithms implementation with custom algorithms
- AI insights powered by OpenAI via Vercel AI SDK
- UI components from shadcn/ui and Tailwind CSS

## Hackathon

PatentBlock was built as a hackathon project to demonstrate how machine learning can democratize intellectual property protection globally. Using 6 advanced ML algorithms, PatentBlock provides instant similarity analysis and risk assessment for ideas before disclosure.

**Tagline**: "Protect your ideas with intelligent ML-powered analysis."

## ML Algorithm Details

### Why 6 Algorithms?
Each algorithm captures different aspects of similarity:
- **TF-IDF** handles importance weighting
- **Cosine Similarity** captures semantic relationships
- **Jaccard** detects term overlap
- **N-gram** finds phrase patterns
- **Semantic** extracts key concepts
- **Levenshtein** handles variations

The composite score combines all signals for the most accurate similarity assessment.
