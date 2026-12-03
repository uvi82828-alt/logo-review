'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ScoreCard } from '@/components/score-card';
import { 
  Share2, 
  ArrowLeft,
  Loader2,
  AlertCircle,
  Clock
} from 'lucide-react';

interface Dimension {
  score: number;
  explanation: string;
  issues: string[];
}

interface Suggestion {
  priority?: 'high' | 'medium' | 'low';
  dimension?: string;
  title?: string;
  description?: string;
  actionable?: string;
  what_to_change?: string;
  how_to_improve?: string[];
  expected_result?: string;
}

interface AnalysisResult {
  id: string;
  overall_score: number;
  dimensions: Record<string, Dimension>;
  suggestions: Suggestion[];
  logo_url?: string;
  created_at: string;
}

export default function SharePage() {
  const params = useParams();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReport();
  }, [params.id]);

  const fetchReport = async () => {
    try {
      const response = await fetch(`/api/report/${params.id}`);
      if (!response.ok) throw new Error('Report not found');
      const data = (await response.json()) as { data: AnalysisResult };
      setResult(data.data);
    } catch (err) {
      setError('This shared report has expired or does not exist.');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-alert-red/10 border-alert-red text-alert-red';
      case 'medium': return 'bg-warning-orange/10 border-warning-orange text-warning-orange';
      case 'low': return 'bg-solar-amber/10 border-solar-amber text-solar-amber';
      default: return 'bg-muted border-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-solar-amber mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">Loading shared report...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="max-w-md text-center px-4">
            <AlertCircle className="h-16 w-16 text-alert-red mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-graphite-ink mb-2">Shared Report Not Found</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <p className="text-sm text-muted-foreground">
              Shared links are valid for 7 days after creation.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container max-w-6xl">
          {/* Share Banner */}
          <div className="mb-8 rounded-lg bg-solar-amber/10 border border-solar-amber p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Share2 className="h-5 w-5 text-solar-amber" />
              <div>
                <p className="font-semibold text-graphite-ink">Shared Logo Analysis</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Valid for 7 days
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-solar-amber hover:underline"
            >
              Create Your Own Analysis →
            </Link>
          </div>

          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-graphite-ink mb-4">
              Logo Analysis Report
            </h1>
            
            {/* Overall Score */}
            <div className="inline-flex items-baseline gap-3 mb-4">
              <span className={`text-7xl font-bold ${
                result.overall_score >= 80 ? 'text-success-green' :
                result.overall_score >= 60 ? 'text-solar-amber' :
                result.overall_score >= 40 ? 'text-warning-orange' : 'text-alert-red'
              }`}>
                {result.overall_score}
              </span>
              <span className="text-2xl text-muted-foreground">/100</span>
            </div>
            
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              For reference — actionable insights are the core value. Focus on improvement suggestions below.
            </p>
          </div>

          {/* Dimensions Grid */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-graphite-ink mb-6">
              Design Dimensions
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(result.dimensions).map(([key, dimension]) => (
                <ScoreCard
                  key={key}
                  title={key.split('_').map(word => 
                    word.charAt(0).toUpperCase() + word.slice(1)
                  ).join(' ')}
                  score={dimension.score}
                  explanation={dimension.explanation}
                  issues={dimension.issues}
                />
              ))}
            </div>
          </div>

          {/* Suggestions Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-graphite-ink mb-6">
              Actionable Suggestions
            </h2>
            <div className="space-y-4">
              {result.suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    {suggestion.priority && <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${getPriorityColor(suggestion.priority!)}`}>
                      {suggestion.priority.toUpperCase()}
                    </span>}
                    <div className="flex-1">
                      {suggestion.what_to_change ? <>
                        <h3 className="text-lg font-semibold text-graphite-ink mb-2">What to change</h3>
                        <p className="text-sm text-muted-foreground">{suggestion.what_to_change}</p>
                        <h3 className="text-lg font-semibold text-graphite-ink mt-5 mb-2">How to improve</h3>
                        <ol className="list-decimal pl-5 space-y-1 text-sm text-muted-foreground">{(suggestion.how_to_improve || []).map((step, stepIndex) => <li key={`${step}-${stepIndex}`}>{step}</li>)}</ol>
                        <h3 className="text-lg font-semibold text-graphite-ink mt-5 mb-2">Expected result</h3>
                        <p className="text-sm text-muted-foreground">{suggestion.expected_result}</p>
                      </> : <>
                        <h3 className="text-lg font-semibold text-graphite-ink mb-2">{suggestion.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{suggestion.description}</p>
                        <div className="bg-whisper-gray rounded-lg p-3 mt-3"><p className="text-sm font-medium text-graphite-ink">{suggestion.actionable}</p></div>
                      </>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Meta Info */}
          <div className="text-center text-sm text-muted-foreground">
            <p>Analysis generated on {new Date(result.created_at).toLocaleDateString()}</p>
            <p className="mt-1">Report valid for 7 days</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
