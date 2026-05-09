/**
 * PatentBlock ML Algorithms
 * Advanced machine learning for idea similarity detection
 */

// Tokenize and preprocess text
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

// Calculate TF-IDF (Term Frequency-Inverse Document Frequency)
export function calculateTFIDF(
  document: string,
  corpus: string[]
): Map<string, number> {
  const tokens = tokenize(document);
  const tfIdf = new Map<string, number>();

  tokens.forEach((term) => {
    // Term Frequency
    const tf = tokens.filter((t) => t === term).length / tokens.length;

    // Inverse Document Frequency
    const docsWithTerm = corpus.filter((doc) => tokenize(doc).includes(term))
      .length;
    const idf = Math.log((corpus.length + 1) / (docsWithTerm + 1)) + 1;

    tfIdf.set(term, tf * idf);
  });

  return tfIdf;
}

// Cosine Similarity between two documents
export function cosineSimilarity(
  doc1: string,
  doc2: string,
  corpus: string[]
): number {
  const vec1 = calculateTFIDF(doc1, corpus);
  const vec2 = calculateTFIDF(doc2, corpus);

  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  // Calculate dot product and magnitudes
  const allTerms = new Set([...vec1.keys(), ...vec2.keys()]);

  allTerms.forEach((term) => {
    const val1 = vec1.get(term) || 0;
    const val2 = vec2.get(term) || 0;

    dotProduct += val1 * val2;
    magnitude1 += val1 * val1;
    magnitude2 += val2 * val2;
  });

  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);

  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }

  return dotProduct / (magnitude1 * magnitude2);
}

// Jaccard Similarity (set-based similarity)
export function jaccardSimilarity(doc1: string, doc2: string): number {
  const set1 = new Set(tokenize(doc1));
  const set2 = new Set(tokenize(doc2));

  const intersection = new Set([...set1].filter((x) => set2.has(x)));
  const union = new Set([...set1, ...set2]);

  return union.size === 0 ? 0 : intersection.size / union.size;
}

// Levenshtein Distance (edit distance)
export function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1, // insertion
          matrix[i - 1][j] + 1 // deletion
        );
      }
    }
  }

  const maxLength = Math.max(str1.length, str2.length);
  return (
    ((maxLength - matrix[str2.length][str1.length]) / maxLength) * 100
  );
}

// N-gram Analysis
export function ngramSimilarity(doc1: string, doc2: string, n: number = 3): number {
  const getNgrams = (text: string): Set<string> => {
    const normalized = text.toLowerCase().replace(/[^\w\s]/g, '');
    const ngrams = new Set<string>();

    for (let i = 0; i <= normalized.length - n; i++) {
      ngrams.add(normalized.substring(i, i + n));
    }

    return ngrams;
  };

  const ngrams1 = getNgrams(doc1);
  const ngrams2 = getNgrams(doc2);

  const intersection = new Set([...ngrams1].filter((x) => ngrams2.has(x)));
  const union = new Set([...ngrams1, ...ngrams2]);

  return union.size === 0 ? 0 : (intersection.size / union.size) * 100;
}

// Semantic Similarity using keyword extraction and weighting
export function semanticSimilarity(doc1: string, doc2: string): number {
  const keywords1 = tokenize(doc1);
  const keywords2 = tokenize(doc2);

  // Extract unique keywords
  const set1 = new Set(keywords1);
  const set2 = new Set(keywords2);

  const commonKeywords = new Set([...set1].filter((x) => set2.has(x)));

  // Calculate based on common keywords
  const similarity =
    (commonKeywords.size / Math.max(set1.size, set2.size)) * 100;

  return Math.min(similarity, 100);
}

// Composite similarity score combining multiple algorithms
export interface SimilarityAnalysis {
  cosineSimilarity: number;
  jaccardSimilarity: number;
  ngramSimilarity: number;
  semanticSimilarity: number;
  levenshteinSimilarity: number;
  compositeScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  riskDescription: string;
}

export function analyzeSimilarity(
  newIdea: string,
  existingIdeas: string[]
): SimilarityAnalysis {
  if (existingIdeas.length === 0) {
    return {
      cosineSimilarity: 0,
      jaccardSimilarity: 0,
      ngramSimilarity: 0,
      semanticSimilarity: 0,
      levenshteinSimilarity: 0,
      compositeScore: 0,
      riskLevel: 'low',
      riskDescription: 'No existing ideas to compare against',
    };
  }

  // Calculate each similarity metric
  const cosineScores = existingIdeas.map((idea) =>
    cosineSimilarity(newIdea, idea, [newIdea, ...existingIdeas])
  );
  const avgCosine = cosineScores.reduce((a, b) => a + b, 0) / cosineScores.length;

  const jaccardScores = existingIdeas.map((idea) =>
    jaccardSimilarity(newIdea, idea)
  );
  const avgJaccard = (jaccardScores.reduce((a, b) => a + b, 0) / jaccardScores.length) * 100;

  const ngramScores = existingIdeas.map((idea) =>
    ngramSimilarity(newIdea, idea, 3)
  );
  const avgNgram = ngramScores.reduce((a, b) => a + b, 0) / ngramScores.length;

  const semanticScores = existingIdeas.map((idea) =>
    semanticSimilarity(newIdea, idea)
  );
  const avgSemantic = semanticScores.reduce((a, b) => a + b, 0) / semanticScores.length;

  const levenScores = existingIdeas.map((idea) =>
    levenshteinDistance(newIdea, idea)
  );
  const avgLevenshtein = levenScores.reduce((a, b) => a + b, 0) / levenScores.length;

  // Weighted composite score
  const compositeScore =
    avgCosine * 0.3 +
    avgJaccard * 0.2 +
    avgNgram * 0.2 +
    avgSemantic * 0.15 +
    avgLevenshtein * 0.15;

  // Determine risk level
  let riskLevel: 'low' | 'medium' | 'high' | 'critical';
  let riskDescription: string;

  if (compositeScore < 20) {
    riskLevel = 'low';
    riskDescription = 'Your idea appears to be unique with low plagiarism risk';
  } else if (compositeScore < 40) {
    riskLevel = 'medium';
    riskDescription = 'Moderate similarity detected; consider adding differentiating elements';
  } else if (compositeScore < 60) {
    riskLevel = 'high';
    riskDescription = 'High similarity found; significant modifications recommended';
  } else {
    riskLevel = 'critical';
    riskDescription = 'Critical similarity detected; this idea may be too similar to existing ones';
  }

  return {
    cosineSimilarity: Math.round(avgCosine * 100),
    jaccardSimilarity: Math.round(avgJaccard),
    ngramSimilarity: Math.round(avgNgram),
    semanticSimilarity: Math.round(avgSemantic),
    levenshteinSimilarity: Math.round(avgLevenshtein),
    compositeScore: Math.round(compositeScore),
    riskLevel,
    riskDescription,
  };
}
