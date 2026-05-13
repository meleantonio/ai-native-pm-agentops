import type { ReadinessScore as ReadinessScoreType } from "@/lib/types";

interface ReadinessScoreProps {
  score: ReadinessScoreType;
  compact?: boolean;
}

export function ReadinessScore({ score, compact = false }: ReadinessScoreProps) {
  const tone = score.overall >= 80 ? "good" : score.overall >= 65 ? "warn" : "bad";
  const dimensions = [
    ["Clarity", score.clarity],
    ["Completeness", score.completeness],
    ["Testability", score.testability],
    ["Context", score.contextSufficiency]
  ] as const;

  if (compact) {
    return (
      <span className={`score-pill ${tone}`} aria-label={`Readiness score ${score.overall}`}>
        {score.overall}
      </span>
    );
  }

  return (
    <div className="readiness-panel">
      <div className="readiness-header">
        <span>Agent-readiness</span>
        <strong className={tone}>{score.overall}</strong>
      </div>
      <div className="score-grid">
        {dimensions.map(([label, value]) => (
          <div className="score-row" key={label}>
            <span>{label}</span>
            <div className="meter" aria-hidden="true">
              <i style={{ width: `${value}%` }} />
            </div>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className={`risk-chip ${score.ambiguityRisk}`}>Ambiguity risk: {score.ambiguityRisk}</div>
      {score.issues.length > 0 ? (
        <ul className="issue-list">
          {score.issues.map((issue) => (
            <li key={issue}>{issue}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
