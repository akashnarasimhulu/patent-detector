'use client';

import { useState } from 'react';
import { Plus, Search, FileText, Clock, CheckCircle, AlertCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import IdeaUploadForm from '@/components/IdeaUploadForm';
import IdeaCard from '@/components/IdeaCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Loading from './loading';

export default function Dashboard() {
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [ideas, setIdeas] = useState([
    {
      id: '1',
      title: 'AI-Powered Email Assistant',
      description: 'A machine learning model that suggests email responses in real-time',
      status: 'verified',
      timestamp: '2026-01-15',
      similarity: 12,
      hash: '0x7a3f...',
    },
    {
      id: '2',
      title: 'Blockchain Supply Chain Tracker',
      description: 'Immutable record of product journey from manufacturer to consumer',
      status: 'pending',
      timestamp: '2026-01-18',
      similarity: 8,
      hash: null,
    },
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const searchParams = useSearchParams();

  const handleAddIdea = (newIdea: any) => {
    setIdeas([{ ...newIdea, id: String(ideas.length + 1) }, ...ideas]);
    setShowUploadForm(false);
  };

  const filteredIdeas = ideas.filter(idea =>
    idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    idea.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Suspense fallback={<Loading />}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground text-sm mt-1">Manage and protect your intellectual property</p>
            </div>
            <Button onClick={() => setShowUploadForm(!showUploadForm)} className="gap-2">
              <Plus className="w-4 h-4" />
              New Idea
            </Button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Upload Form */}
          {showUploadForm && (
            <div className="mb-8">
              <IdeaUploadForm onSubmit={handleAddIdea} onCancel={() => setShowUploadForm(false)} />
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 bg-card border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Total Ideas</p>
                  <p className="text-3xl font-bold">{ideas.length}</p>
                </div>
                <FileText className="w-8 h-8 text-primary/40" />
              </div>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Verified</p>
                  <p className="text-3xl font-bold">{ideas.filter(i => i.status === 'verified').length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500/40" />
              </div>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Pending</p>
                  <p className="text-3xl font-bold">{ideas.filter(i => i.status === 'pending').length}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500/40" />
              </div>
            </Card>
            <Card className="p-6 bg-card border-border">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Protected</p>
                  <p className="text-3xl font-bold">{ideas.filter(i => i.hash).length}</p>
                </div>
                <Lock className="w-8 h-8 text-blue-500/40" />
              </div>
            </Card>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search your ideas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none transition"
            />
          </div>

          {/* Ideas List */}
          <div className="space-y-4">
            {filteredIdeas.length > 0 ? (
              filteredIdeas.map(idea => (
                <IdeaCard key={idea.id} idea={idea} />
              ))
            ) : (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-muted-foreground">No ideas found. Create your first one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Suspense>
  );
}
