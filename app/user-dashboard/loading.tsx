export default function Loading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="h-8 w-32 bg-muted rounded-lg animate-pulse" />
          <div className="flex gap-3">
            <div className="h-10 w-24 bg-muted rounded-lg animate-pulse" />
            <div className="h-10 w-24 bg-muted rounded-lg animate-pulse" />
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Search Section */}
        <div className="p-8 mb-12 bg-card border border-border rounded-lg">
          <div className="h-8 w-48 bg-muted rounded-lg animate-pulse mb-6" />

          <div className="space-y-4">
            <div className="h-12 bg-muted rounded-lg animate-pulse" />
            <div className="flex gap-3">
              <div className="h-10 w-32 bg-muted rounded-lg animate-pulse" />
              <div className="h-10 w-24 bg-muted rounded-lg animate-pulse" />
            </div>
          </div>
        </div>

        {/* Results Placeholder */}
        <div className="space-y-6">
          <div className="h-8 w-64 bg-muted rounded-lg animate-pulse" />

          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-6 bg-card border border-border rounded-lg">
                <div className="mb-4">
                  <div className="h-6 w-48 bg-muted rounded-lg animate-pulse mb-2" />
                  <div className="h-5 w-20 bg-muted rounded-full animate-pulse" />
                </div>

                <div className="h-4 w-full bg-muted rounded-lg animate-pulse mb-4" />

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6].map(j => (
                    <div key={j} className="h-16 bg-muted rounded-lg animate-pulse" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
