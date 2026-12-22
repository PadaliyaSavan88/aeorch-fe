import { scoreLabel } from '@/lib/siteTheme';

/*
 * One score, 0 to 100. The bar is always the score color on the score track: ink on light,
 * yellow on dark. Never colored by value; the number and the name carry the meaning.
 */
export function ScoreBar({ score, value, description }: { score: string; value: number | null; description?: string }) {
  const pct = value == null ? 0 : Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="grid grid-cols-1 items-center gap-x-8 gap-y-2 border-t border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
      <span className="text-title">{scoreLabel(score)}</span>
      {description ? <span className="text-ink-muted">{description}</span> : <span className="hidden sm:block" />}
      <span className="flex items-center gap-4">
        <span className="h-[10px] flex-1 rounded-[2px] bg-score-track" aria-hidden="true">
          <span className="block h-[10px] rounded-[2px] bg-score" style={{ width: `${pct}%` }} />
        </span>
        <b className="w-8 text-right font-semibold tabular-nums">{value == null ? 'n/a' : pct}</b>
      </span>
    </div>
  );
}

/** The five scores in their fixed order. Pass values keyed by score name. */
export function ScoreBars({ values, descriptions }: { values: Record<string, number | null>; descriptions?: Record<string, string> }) {
  const order = ['SEO', 'AEO', 'GEO', 'AI Compatibility', 'Authority'];
  return (
    <div className="border-b border-line">
      {order.map(key => (
        <ScoreBar key={key} score={key} value={values[key] ?? null} description={descriptions?.[key]} />
      ))}
    </div>
  );
}
