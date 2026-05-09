'use client';

import React from "react"

import { useState } from 'react';
import { Upload, Plus, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  abstraction: string;
  mechanism: string;
  domain?: string;
  createdAt: string;
}

export default function AdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    abstraction: '',
    mechanism: '',
    domain: '',
  });

  const handleCSVUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const text = await file.text();
      const lines = text.split('\n').filter(l => l.trim());
      
      // Parse CSV (simple implementation)
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const newProjects = lines.slice(1).map((line, idx) => {
        const values = line.split(',').map(v => v.trim());
        const project: any = {
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        };
        
        headers.forEach((header, i) => {
          project[header] = values[i] || '';
        });
        
        return project;
      });

      setProjects(prev => [...prev, ...newProjects]);
      setCsvData(`Successfully uploaded ${newProjects.length} projects`);
      
      // Save to server
      await fetch('/api/admin/upload-projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProjects),
      });

      setTimeout(() => setCsvData(''), 3000);
    } catch (error) {
      console.error('CSV upload error:', error);
      setCsvData('Error uploading CSV');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async () => {
    if (!formData.title || !formData.abstraction || !formData.mechanism) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/admin/add-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newProject = await response.json();
        setProjects(prev => [...prev, newProject]);
        setFormData({ title: '', abstraction: '', mechanism: '', domain: '' });
        setShowForm(false);
      }
    } catch (error) {
      console.error('Error adding project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      await fetch(`/api/admin/delete-project/${id}`, { method: 'DELETE' });
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <div className="flex gap-3">
            <Link href="/user-dashboard">
              <Button variant="outline">User Dashboard</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Home</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Upload Section */}
        <Card className="p-8 mb-8 bg-card border border-border">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Upload className="w-6 h-6" />
            Bulk Upload Projects (CSV)
          </h2>

          <div className="space-y-4">
            <div className="p-6 border-2 border-dashed border-border rounded-lg text-center hover:border-primary/50 transition">
              <input
                type="file"
                accept=".csv"
                onChange={handleCSVUpload}
                disabled={loading}
                className="hidden"
                id="csv-upload"
              />
              <label htmlFor="csv-upload" className="cursor-pointer block">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="font-medium mb-1">Drop CSV file here or click to upload</p>
                <p className="text-sm text-muted-foreground">
                  CSV format: title, abstraction, mechanism, domain
                </p>
              </label>
            </div>

            {csvData && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                <p className="text-green-400 text-sm">{csvData}</p>
              </div>
            )}

            <div className="bg-secondary/30 p-4 rounded-lg text-sm">
              <p className="font-medium mb-2">CSV Format Example:</p>
              <pre className="text-xs text-muted-foreground overflow-x-auto">
                title,abstraction,mechanism,domain
                Project A,Description here,How it works,Category
                Project B,Another description,Another method,Another category
              </pre>
            </div>
          </div>
        </Card>

        {/* Manual Add Section */}
        <Card className="p-8 mb-8 bg-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Plus className="w-6 h-6" />
              Add Project Manually
            </h2>
            <Button
              onClick={() => setShowForm(!showForm)}
              variant={showForm ? 'default' : 'outline'}
            >
              {showForm ? 'Cancel' : 'Add New Project'}
            </Button>
          </div>

          {showForm && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Project Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter project title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Abstraction</label>
                <textarea
                  value={formData.abstraction}
                  onChange={e => setFormData({ ...formData, abstraction: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-24"
                  placeholder="Describe the project in detail"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mechanism</label>
                <textarea
                  value={formData.mechanism}
                  onChange={e => setFormData({ ...formData, mechanism: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-24"
                  placeholder="Explain how it works"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Domain (Optional)</label>
                <input
                  type="text"
                  value={formData.domain}
                  onChange={e => setFormData({ ...formData, domain: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., AI/ML, Web, Mobile"
                />
              </div>

              <div className="flex gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddProject}
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Project'}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Projects List */}
        <Card className="p-8 bg-card border border-border">
          <h2 className="text-2xl font-bold mb-6">All Projects ({projects.length})</h2>

          {projects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No projects added yet</p>
              <p className="text-sm text-muted-foreground">Upload a CSV file or add projects manually</p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map(project => (
                <div
                  key={project.id}
                  className="p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/50 transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{project.title}</h3>
                      {project.domain && (
                        <span className="inline-block mt-1 px-2 py-1 text-xs rounded-full bg-primary/20 text-primary">
                          {project.domain}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1 bg-transparent"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteProject(project.id)}
                        className="gap-1 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">{project.abstraction}</p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium">Mechanism:</span> {project.mechanism}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
