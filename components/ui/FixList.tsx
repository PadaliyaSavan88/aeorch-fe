import { Badge, type BadgeTone } from './Badge';

/*
 * Fixes in rank order, most valuable first.
 *
 * A Fix shows either the points it is worth or its severity, never a made-up number. Real
 * Reports pass severity: the backend ranks Fixes but does not estimate points. Points are for
 * labelled examples on marketing pages ("Example report").
 */
export type FixSeverity = 'high' | 'medium' | 'low';

export type Fix =
  | { title: string; detail?: string; points: number; severity?: never }
  | { title: string; detail?: string; severity: FixSeverity; points?: never }
  | { title: string; detail?: string; points?: never; severity?: never };

const SEVERITY: Record<FixSeverity, { tone: BadgeTone; word: string }> = {
  high: { tone: 'bad', word: 'High impact' },
  medium: { tone: 'warn', word: 'Medium impact' },
  low: { tone: 'neutral', word: 'Low impact' },
};

export function FixList({ fixes }: { fixes: Fix[] }) {
  return (
    <ol>
      {fixes.map((fix, i) => (
        <li key={i} className="flex items-center justify-between gap-4 border-t border-line py-[14px]">
          <span className="min-w-0">
            <span className="block">{fix.title}</span>
            {fix.detail && <span className="block text-small text-ink-muted">{fix.detail}</span>}
          </span>
          {fix.points != null ? (
            <span className="shrink-0 rounded-sm bg-highlight px-2 py-0.5 text-[15px] font-semibold leading-[22px] text-on-highlight tabular-nums">
              +{fix.points}
            </span>
          ) : fix.severity ? (
            <Badge tone={SEVERITY[fix.severity].tone} className="shrink-0">
              {SEVERITY[fix.severity].word}
            </Badge>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
