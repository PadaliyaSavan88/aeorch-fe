import type { ReactNode, ThHTMLAttributes, TdHTMLAttributes } from 'react';
import { cn } from './cn';

/*
 * Data table in a card. Numbers use tabular figures. Mark the reader's own row with `own`
 * (soft highlight). Scrolls sideways on narrow screens instead of squashing columns.
 */
export function Table({ children, minWidth = 640, label }: { children: ReactNode; minWidth?: number; label?: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-surface-raised" role="region" aria-label={label} tabIndex={label ? 0 : undefined}>
      <table className="w-full border-separate border-spacing-0" style={{ minWidth }}>
        {children}
      </table>
    </div>
  );
}

export function THead({ children }: { children: ReactNode }) {
  return <thead>{children}</thead>;
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="[&>tr:last-child>*]:border-b-0">{children}</tbody>;
}

export function Tr({ children, own = false }: { children: ReactNode; own?: boolean }) {
  return <tr className={cn(own && '[&>*]:bg-highlight-soft')}>{children}</tr>;
}

export function Th({ className, scope = 'col', ...rest }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th scope={scope} className={cn('border-b border-line p-4 text-left font-semibold', className)} {...rest} />;
}

export function Td({ className, ...rest }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('border-b border-line p-4 text-left tabular-nums', className)} {...rest} />;
}
