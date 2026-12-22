'use client';

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from './cn';

const inputBase =
  'h-12 w-full min-w-0 rounded-md border bg-surface-raised px-4 text-[16px] leading-normal text-ink ' +
  'placeholder:text-ink-muted placeholder:opacity-100 transition-shadow duration-150 ease-out ' +
  'disabled:cursor-not-allowed disabled:opacity-60';

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  invalid?: boolean;
  className?: string;
};

/** A bare input. Prefer Field, which pairs it with a visible label and an error message. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ invalid, className, ...rest }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(inputBase, invalid ? 'border-bad' : 'border-line-strong', className)}
      {...rest}
    />
  );
});

export function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="font-semibold text-ink">
      {children}
    </label>
  );
}

type FieldProps = Omit<InputProps, 'id' | 'invalid'> & {
  label: string;
  /** Shown under the input. */
  hint?: ReactNode;
  /** Say what happened and what to do, e.g. "Enter a full address, like clientsite.com." */
  error?: string;
  id?: string;
};

/** Label, input, and a hint or error, wired together for screen readers. */
export function Field({ label, hint, error, id, ...rest }: FieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const noteId = `${inputId}-note`;
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={inputId}>{label}</Label>
      <Input id={inputId} invalid={Boolean(error)} aria-describedby={error || hint ? noteId : undefined} {...rest} />
      {error ? (
        <p id={noteId} className="text-small text-bad">
          {error}
        </p>
      ) : hint ? (
        <p id={noteId} className="text-small text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
