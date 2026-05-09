import { searchProjects, getAllProjects } from '@/lib/project-database';
import { analyzeSimilarity } from '@/lib/ml-algorithms';

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    if (!query || query.trim() === '') {
      return new Response(
        JSON.stringify({ error: 'Search query is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Get all projects and calculate similarity
    const allProjects = getAllProjects();
    
    // Prepare project texts for comparison
    const projectTexts = allProjects.map(p => 
      `${p.title} ${p.abstraction} ${p.mechanism} ${p.domain || ''}`
    );

    // Run ML similarity analysis
    const mlAnalysis = analyzeSimilarity(query, projectTexts);

    // Map results back to projects with ML metrics
    const results = allProjects
      .map((project, index) => {
        const similarity = mlAnalysis.cosineSimilarity;
        const riskLevel = mlAnalysis.riskLevel;

        return {
          id: project.id,
          title: project.title,
          abstraction: project.abstraction,
          domain: project.domain,
          similarity: Math.round(similarity),
          riskLevel,
          metrics: {
            cosine: Math.round(mlAnalysis.cosineSimilarity),
            jaccard: Math.round(mlAnalysis.jaccardSimilarity),
            ngram: Math.round(mlAnalysis.ngramSimilarity),
            semantic: Math.round(mlAnalysis.semanticSimilarity),
            levenshtein: Math.round(mlAnalysis.levenshteinSimilarity),
            composite: Math.round(mlAnalysis.compositeScore),
          },
        };
      })
      // Filter results with reasonable similarity threshold
      .filter(r => r.similarity > 15)
      // Sort by composite score
      .sort((a, b) => b.metrics.composite - a.metrics.composite);

    return new Response(
      JSON.stringify({
        query,
        results: results.slice(0, 10), // Limit to top 10 results
        total: results.length,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Search error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to search projects' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
