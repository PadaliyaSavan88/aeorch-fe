import { cn } from './cn';

/*
 * Status always has a word. Tones describe severity or change only, never decoration.
 * children is a string on purpose: a color-only badge can't be written.
 */
export type BadgeTone = 'neutral' | 'good' | 'warn' | 'bad';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-surface-sunken text-ink-muted',
  good: 'bg-good-soft text-good',
  warn: 'bg-warn-soft text-warn',
  bad: 'bg-bad-soft text-bad',
};

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block whitespace-nowrap rounded-sm px-2 py-px text-[14px] font-semibold leading-[22px]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
