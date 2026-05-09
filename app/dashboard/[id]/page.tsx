'use client';

import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Lock, CheckCircle, Copy, Share2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function IdeaDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Mock data - in a real app, this would be fetched
  const idea = {
    id,
    title: 'AI-Powered Email Assistant',
    description: 'A machine learning model that suggests email responses in real-time using transformer-based NLP',
    category: 'Software',
    createdAt: '2026-01-15T10:30:00Z',
    status: 'verified',
    similarity: 12,
    hash: '0x7a3f2e1b8c9d0f5a4e6b2d1c8f9a0e3b7c2d5e8f',
    details: `
Technical Specifications:
- Architecture: Transformer-based neural network
- Model: Fine-tuned GPT variant
- Input: Email context and user preferences
- Output: Ranked response suggestions
- Latency: <100ms per suggestion
- Accuracy: 94.2% user satisfaction

Key Features:
1. Real-time suggestion generation
2. Context-aware responses
3. User preference learning
4. Multi-language support
5. Privacy-preserving local processing

Implementation Details:
- Framework: PyTorch for model training
- API: FastAPI for inference
- Frontend: React with WebAssembly ONNX runtime
- Database: Vector database for semantic search
    `,
    owner: 'innovation@company.com',
    blockchain: {
      chain: 'Ethereum',
      network: 'Mainnet',
      contract: '0x5Fe8E4....',
      timestamp: '2026-01-15T10:35:00Z',
    },
  };

  const copyHash = () => {
    navigator.clipboard.writeText(idea.hash);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{idea.title}</h1>
              <p className="text-muted-foreground">{idea.description}</p>
            </div>
            <div
              className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
                idea.status === 'verified'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              {idea.status === 'verified' ? 'Verified & Protected' : 'Pending'}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Details Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Metadata Card */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-4">Metadata</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium">{idea.category}</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Created</span>
                  <span className="font-medium">{new Date(idea.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Owner</span>
                  <span className="font-medium text-xs">{idea.owner}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Similarity Score</span>
                  <span
                    className={`font-bold ${
                      idea.similarity < 10 ? 'text-green-400' : 'text-yellow-400'
                    }`}
                  >
                    {idea.similarity}%
                  </span>
                </div>
              </div>
            </Card>

            {/* Technical Details */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-4">Technical Details</h2>
              <pre className="bg-secondary/50 p-4 rounded-lg overflow-auto text-xs text-muted-foreground whitespace-pre-wrap break-words max-h-80">
                {idea.details}
              </pre>
            </Card>

            {/* Blockchain Registration */}
            <Card className="p-6 bg-card border border-border">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Blockchain Registration
              </h2>
              <div className="space-y-4">
                <div>
                  <span className="text-muted-foreground text-sm">Blockchain</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono bg-secondary/30 px-3 py-2 rounded text-sm">{idea.blockchain.chain}</span>
                    <span className="text-xs text-muted-foreground">{idea.blockchain.network}</span>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground text-sm">Transaction Hash</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-mono bg-secondary/30 px-3 py-2 rounded text-sm flex-1 truncate">{idea.hash}</span>
                    <Button size="sm" variant="outline" onClick={copyHash}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground text-sm">Registered At</span>
                  <p className="font-medium mt-1">{new Date(idea.blockchain.timestamp).toLocaleString()}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="p-6 bg-card border border-border">
              <h3 className="font-bold mb-4">Actions</h3>
              <div className="space-y-3">
                <Button className="w-full gap-2 bg-transparent" variant="outline">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button className="w-full gap-2 bg-transparent" variant="outline">
                  <Download className="w-4 h-4" />
                  Certificate
                </Button>
              </div>
            </Card>

            {/* Status Card */}
            <Card className="p-6 bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                Protected
              </h3>
              <p className="text-sm text-muted-foreground">
                Your idea is secured on the blockchain with cryptographic proof of ownership.
              </p>
            </Card>

            {/* Info Card */}
            <Card className="p-6 bg-secondary/30 border border-border">
              <h3 className="font-bold mb-3">What Now?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Patent filing documents ready</li>
                <li>• Export proof of ownership</li>
                <li>• Share with collaborators</li>
                <li>• Set up license terms</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
