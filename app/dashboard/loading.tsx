export default function Loading() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header Skeleton */}
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <div className="h-8 w-40 bg-secondary/50 rounded animate-pulse mb-2" />
            <div className="h-4 w-64 bg-secondary/50 rounded animate-pulse" />
          </div>
          <div className="h-10 w-32 bg-secondary/50 rounded animate-pulse" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards Skeleton */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="p-6 bg-card border border-border rounded-lg">
              <div className="h-4 w-20 bg-secondary/50 rounded mb-3 animate-pulse" />
              <div className="h-8 w-12 bg-secondary/50 rounded animate-pulse" />
            </div>
          ))}
        </div>

        {/* Search Bar Skeleton */}
        <div className="h-12 bg-secondary/50 rounded-lg mb-8 animate-pulse" />

        {/* Ideas List Skeleton */}
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="p-6 bg-card border border-border rounded-lg">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="h-5 w-48 bg-secondary/50 rounded mb-2 animate-pulse" />
                  <div className="h-4 w-full bg-secondary/50 rounded mb-4 animate-pulse" />
                  <div className="flex gap-6">
                    <div className="h-4 w-32 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-4 w-32 bg-secondary/50 rounded animate-pulse" />
                  </div>
                </div>
                <div className="h-8 w-24 bg-secondary/50 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
