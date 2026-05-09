'use client';

import { CheckCircle, Clock, Copy, ExternalLink, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Idea {
  id: string;
  title: string;
  description: string;
  status: 'verified' | 'pending';
  timestamp: string;
  similarity: number;
  hash: string | null;
}

interface IdeaCardProps {
  idea: Idea;
}

export default function IdeaCard({ idea }: IdeaCardProps) {
  const copyHash = () => {
    if (idea.hash) {
      navigator.clipboard.writeText(idea.hash);
    }
  };

  return (
    <Card className="p-6 bg-card border border-border hover:border-primary/50 transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold">{idea.title}</h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                idea.status === 'verified'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}
            >
              {idea.status === 'verified' ? (
                <>
                  <CheckCircle className="w-3 h-3" />
                  Verified
                </>
              ) : (
                <>
                  <Clock className="w-3 h-3" />
                  Pending
                </>
              )}
            </span>
          </div>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{idea.description}</p>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="text-muted-foreground">Registered:</span>
              <span className="ml-2 font-medium">{idea.timestamp}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Similarity:</span>
              <span
                className={`ml-2 font-medium ${
                  idea.similarity < 10 ? 'text-green-400' : idea.similarity < 20 ? 'text-yellow-400' : 'text-orange-400'
                }`}
              >
                {idea.similarity}%
              </span>
            </div>
            {idea.hash && (
              <div>
                <span className="text-muted-foreground">Blockchain:</span>
                <span className="ml-2 font-mono text-xs bg-secondary/30 px-2 py-1 rounded">{idea.hash}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {idea.hash && (
            <>
              <Button size="sm" variant="outline" onClick={copyHash} title="Copy hash">
                <Copy className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" title="View on blockchain">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </>
          )}
          {!idea.hash && (
            <Button size="sm" variant="outline" className="gap-2 bg-transparent">
              <Lock className="w-4 h-4" />
              Register
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
