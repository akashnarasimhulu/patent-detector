'use client';

import React from "react"
import { useState } from 'react';
import { X, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface IdeaUploadFormProps {
  onSubmit: (idea: any) => void;
  onCancel: () => void;
}

export default function IdeaUploadForm({ onSubmit, onCancel }: IdeaUploadFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'technology',
    details: '',
  });
  const [similarity, setSimilarity] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('form'); // 'form' | 'analyzing' | 'result'
  const [mlAnalysis, setMLAnalysis] = useState<any>(null); // Declare setMLAnalysis variable

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert('Please fill in title and description');
      return;
    }

    setLoading(true);
    setStep('analyzing');

    try {
      const response = await fetch('/api/analyze-similarity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Analysis failed');

      const data = await response.json();
      setMLAnalysis(data);
      setStep('result');
    } catch (error) {
      console.error('Error analyzing:', error);
      alert('Failed to analyze idea. Please try again.');
      setStep('form');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setLoading(true);

    // Register idea with ML analysis results
    const newIdea = {
      title: formData.title,
      description: formData.description,
      status: 'protected',
      timestamp: new Date().toISOString().split('T')[0],
      mlScore: mlAnalysis?.mlAnalysis?.compositeScore || 0,
      riskLevel: mlAnalysis?.mlAnalysis?.riskLevel || 'unknown',
      hash: Math.random().toString(16).substr(2, 16),
    };
    onSubmit(newIdea);
    setLoading(false);
  };

  return (
    <Card className="p-8 bg-card border border-border">
      {step === 'form' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Upload New Idea</h2>
            <button onClick={onCancel} className="text-muted-foreground hover:text-foreground transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Idea Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Give your idea a catchy name"
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none transition"
              >
                <option value="technology">Technology</option>
                <option value="software">Software</option>
                <option value="hardware">Hardware</option>
                <option value="biotech">Biotech</option>
                <option value="business">Business Model</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Brief Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your innovation in 2-3 sentences"
                rows={3}
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none transition resize-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Technical Details (Optional)</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                placeholder="Add any technical specifications, diagrams, or implementation details"
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:border-primary focus:outline-none transition resize-none"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={onCancel} type="button">
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="gap-2">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                Analyze with AI
              </Button>
            </div>
          </form>
        </div>
      )}

      {step === 'analyzing' && (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 border-4 border-border rounded-full border-t-primary animate-spin mb-6" />
          <h3 className="text-xl font-bold mb-2">Analyzing Your Idea</h3>
          <p className="text-muted-foreground text-center">
            Our AI is scanning the patent database and checking for similar ideas...
          </p>
        </div>
      )}

      {step === 'result' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Analysis Complete</h2>
            <button onClick={onCancel} className="text-muted-foreground hover:text-foreground transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className={`rounded-lg p-8 mb-6 border-2 ${
            mlAnalysis?.mlAnalysis?.riskLevel === 'low'
              ? 'bg-green-500/10 border-green-500/30'
              : mlAnalysis?.mlAnalysis?.riskLevel === 'medium'
                ? 'bg-yellow-500/10 border-yellow-500/30'
                : mlAnalysis?.mlAnalysis?.riskLevel === 'high'
                  ? 'bg-orange-500/10 border-orange-500/30'
                  : 'bg-red-500/10 border-red-500/30'
          }`}>
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 flex-shrink-0 mt-1" style={{
                color: mlAnalysis?.mlAnalysis?.riskLevel === 'low' ? '#22c55e' : '#ef4444'
              }} />
              <div className="flex-1">
                <h3 className="text-lg font-bold mb-2">ML Analysis Results</h3>
                <div className="space-y-2 mb-4">
                  <p className="text-sm"><strong>Composite Similarity Score:</strong> {mlAnalysis?.mlAnalysis?.compositeScore}%</p>
                  <p className="text-sm"><strong>Risk Level:</strong> <span className="capitalize font-semibold">{mlAnalysis?.mlAnalysis?.riskLevel}</span></p>
                  <p className="text-sm text-muted-foreground">{mlAnalysis?.mlAnalysis?.riskDescription}</p>
                </div>
                {mlAnalysis?.aiInsights && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded border border-border">
                    <p className="text-sm"><strong>AI Insights:</strong></p>
                    <p className="text-sm text-muted-foreground mt-1">{mlAnalysis.aiInsights}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <p className="text-muted-foreground">Cosine Similarity</p>
                <p className="font-bold">{mlAnalysis?.mlAnalysis?.cosineSimilarity}%</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <p className="text-muted-foreground">Jaccard Index</p>
                <p className="font-bold">{mlAnalysis?.mlAnalysis?.jaccardSimilarity}%</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <p className="text-muted-foreground">N-gram Match</p>
                <p className="font-bold">{mlAnalysis?.mlAnalysis?.ngramSimilarity}%</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/30 border border-border">
                <p className="text-muted-foreground">Semantic Sim</p>
                <p className="font-bold">{mlAnalysis?.mlAnalysis?.semanticSimilarity}%</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setStep('form')} type="button">
              Back
            </Button>
            <Button onClick={handleRegister} disabled={loading} className="gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              Save & Protect Idea
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
