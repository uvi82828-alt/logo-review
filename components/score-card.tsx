import { CheckCircle2, AlertCircle, AlertTriangle, XCircle } from 'lucide-react';

interface Dimension {
  score: number;
  explanation: string;
  issues: string[];
}

interface ScoreCardProps {
  title?: string;
  score?: number;
  explanation?: string;
  issues?: string[];
  // Alternative prop format for compatibility
  dimension?: string;
  data?: Dimension;
}

export function ScoreCard({ dimension, data, title, score, explanation, issues }: ScoreCardProps) {
  // Support both prop formats
  const displayTitle = title || (dimension ? formatDimensionName(dimension) : 'Unknown Dimension');
  const displayScore = score ?? data?.score ?? 0;
  const displayExplanation = explanation || data?.explanation || '';
  const displayIssues = issues || data?.issues || [];

  function formatDimensionName(name: string): string {
    return name
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  const getScoreColor = (scoreVal: number) => {
    if (scoreVal >= 80) return 'text-success-green';
    if (scoreVal >= 60) return 'text-solar-amber';
    if (scoreVal >= 40) return 'text-warning-orange';
    return 'text-alert-red';
  };

  const getScoreIcon = (scoreVal: number) => {
    if (scoreVal >= 80) return <CheckCircle2 className="h-5 w-5 text-success-green" />;
    if (scoreVal >= 60) return <CheckCircle2 className="h-5 w-5 text-solar-amber" />;
    if (scoreVal >= 40) return <AlertTriangle className="h-5 w-5 text-warning-orange" />;
    return <AlertCircle className="h-5 w-5 text-alert-red" />;
  };

  const getScoreLabel = (scoreVal: number) => {
    if (scoreVal >= 80) return 'Excellent';
    if (scoreVal >= 60) return 'Good';
    if (scoreVal >= 40) return 'Needs Improvement';
    return 'Critical Issues';
  };

  const getBorderClass = (scoreVal: number) => {
    if (scoreVal >= 80) return 'border-success-green';
    if (scoreVal >= 60) return 'border-solar-amber';
    if (scoreVal >= 40) return 'border-warning-orange';
    return 'border-alert-red';
  };

  return (
    <div className={`rounded-lg border-l-4 ${getBorderClass(displayScore)} bg-card p-6 shadow-sm transition-all hover:shadow-md`}>
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-foreground mb-1">
            {displayTitle}
          </h3>
          <div className="flex items-center gap-2">
            {getScoreIcon(displayScore)}
            <span className={`text-3xl font-bold ${getScoreColor(displayScore)}`}>
              {displayScore}
            </span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
        </div>
      </div>

      {/* Score label */}
      <div className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${getScoreColor(displayScore)} bg-opacity-10`}>
        {getScoreLabel(displayScore)}
      </div>

      {/* Explanation */}
      {displayExplanation && (
        <p className="mb-4 text-sm text-muted-foreground">
          {displayExplanation}
        </p>
      )}

      {/* Issues */}
      {displayIssues && displayIssues.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Issues Identified:</h4>
          <ul className="space-y-1">
            {displayIssues.map((issue, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-warning-orange" />
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface OverallScoreProps {
  score: number;
}

export function OverallScore({ score }: OverallScoreProps) {
  const getScoreColor = (scoreVal: number) => {
    if (scoreVal >= 80) return 'text-success-green';
    if (scoreVal >= 60) return 'text-solar-amber';
    if (scoreVal >= 40) return 'text-warning-orange';
    return 'text-alert-red';
  };

  return (
    <div className="rounded-lg border-2 border-border bg-card p-8 text-center shadow-sm">
      <h3 className="mb-4 text-lg font-medium text-muted-foreground">
        Overall Score
      </h3>
      <div className={`text-7xl font-bold ${getScoreColor(score)}`}>
        {score}
      </div>
      <div className="mt-2 text-sm text-muted-foreground">
        out of 100
      </div>
      <p className="mt-4 text-xs text-muted-foreground italic">
        (For reference — actionable insights are the core value)
      </p>
    </div>
  );
}
