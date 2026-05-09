'use client';

import React from "react"
import { Suspense } from 'react';
import Loading from './loading';

import { useState, useEffect } from 'react';
import { Search, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface SearchResult {
  id: string;
  title: string;
  abstraction: string;
  domain?: string;
  similarity: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  metrics: {
    cosine: number;
    jaccard: number;
    ngram: number;
    semantic: number;
    levenshtein: number;
    composite: number;
  };
}

export default function UserDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [savedProjects, setSavedProjects] = useState<any[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch('/api/user/search-projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (response.ok) {
        const data = await response.json();
        setResults(data.results);
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProject = (project: SearchResult) => {
    setSavedProjects(prev => {
      const exists = prev.some(p => p.id === project.id);
      if (exists) {
        return prev.filter(p => p.id !== project.id);
      }
      return [...prev, project];
    });
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-500/10 border-green-500/30 text-green-400';
      case 'medium':
        return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
      case 'high':
        return 'bg-orange-500/10 border-orange-500/30 text-orange-400';
      case 'critical':
        return 'bg-red-500/10 border-red-500/30 text-red-400';
      default:
        return 'bg-primary/10 border-primary/30 text-primary';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Project Search</h1>
          <div className="flex gap-3">
            <Link href="/admin">
              <Button variant="outline" size="sm">Admin Panel</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm">Home</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Search Section */}
        <Card className="p-8 mb-12 bg-card border border-border">
          <h2 className="text-2xl font-bold mb-6">Search for Projects</h2>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Enter project title, abstraction, or domain..."
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                {loading ? 'Searching...' : 'Search Projects'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setResults([]);
                  setSearched(false);
                }}
              >
                Clear
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>Search by project title, abstraction keywords, domain, or mechanism</p>
            </div>
          </form>
        </Card>

        {/* Results Section */}
        {searched && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {results.length > 0 ? `Found ${results.length} similar projects` : 'No similar projects found'}
              </h2>
              {results.length > 0 && (
                <span className="text-sm text-muted-foreground">
                  {savedProjects.length} saved
                </span>
              )}
            </div>

            {results.length === 0 ? (
              <Card className="p-12 bg-card border border-border text-center">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Great News!</h3>
                <p className="text-muted-foreground">
                  No similar projects found. Your project appears to be unique!
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {results.map(result => (
                  <Card key={result.id} className="p-6 bg-card border border-border hover:border-primary/50 transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold">{result.title}</h3>
                        {result.domain && (
                          <span className="inline-block mt-1 px-2 py-1 text-xs rounded-full bg-primary/20 text-primary">
                            {result.domain}
                          </span>
                        )}
                      </div>
                      <Button
                        variant={savedProjects.some(p => p.id === result.id) ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleSaveProject(result)}
                      >
                        {savedProjects.some(p => p.id === result.id) ? 'Saved' : 'Save'}
                      </Button>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{result.abstraction}</p>

                    {/* Risk Assessment */}
                    <div className={`p-3 rounded-lg border mb-4 ${getRiskColor(result.riskLevel)}`}>
                      <div className="flex items-center gap-2 font-medium">
                        {result.riskLevel === 'low' ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        Risk Level: <span className="capitalize">{result.riskLevel}</span>
                      </div>
                      <p className="text-xs mt-1 opacity-80">
                        Similarity Score: {result.similarity}%
                      </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">Cosine</div>
                        <div className="font-bold text-primary">{result.metrics.cosine}%</div>
                      </div>
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">Jaccard</div>
                        <div className="font-bold text-primary">{result.metrics.jaccard}%</div>
                      </div>
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">N-gram</div>
                        <div className="font-bold text-primary">{result.metrics.ngram}%</div>
                      </div>
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">Semantic</div>
                        <div className="font-bold text-primary">{result.metrics.semantic}%</div>
                      </div>
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">Levenshtein</div>
                        <div className="font-bold text-primary">{result.metrics.levenshtein}%</div>
                      </div>
                      <div className="p-2 bg-secondary/30 rounded">
                        <div className="text-muted-foreground">Composite</div>
                        <div className="font-bold text-primary">{result.metrics.composite}%</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {!searched && (
          <Card className="p-12 bg-card border border-border text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-bold mb-2">Ready to search?</h3>
            <p className="text-muted-foreground">
              Enter your project details above to find similar projects in our database using advanced ML algorithms.
            </p>
          </Card>
        )}

        {/* Saved Projects */}
        {savedProjects.length > 0 && (
          <Card className="p-8 bg-card border border-border mt-12">
            <h2 className="text-xl font-bold mb-6">Saved Similar Projects</h2>
            <div className="space-y-3">
              {savedProjects.map(project => (
                <div key={project.id} className="p-3 rounded-lg bg-secondary/30 border border-border text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{project.title}</p>
                      <p className="text-xs text-muted-foreground">Similarity: {project.similarity}%</p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleSaveProject(project)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}

export const dynamic = 'force-dynamic';
