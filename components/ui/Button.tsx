import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';

/*
 * One filled button per view: "filled" is the primary action, everything else is "outlined"
 * or "quiet". Never pill-shaped.
 */
export type ButtonVariant = 'filled' | 'outlined' | 'quiet';
export type ButtonSize = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border ' +
  'transition-colors duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  filled: 'border-action bg-action font-semibold text-on-action',
  outlined: 'border-line-strong bg-transparent font-semibold text-ink hover:bg-surface-sunken',
  // Quiet buttons sit inline with nav text: medium weight, and padding left to the caller.
  quiet: 'border-transparent bg-transparent font-medium text-ink hover:bg-surface-sunken',
};

const sizes: Record<ButtonSize, string> = {
  md: 'h-12 text-[16px] leading-none',
  sm: 'h-11 text-[15px] leading-none',
};

const padding: Record<ButtonSize, string> = { md: 'px-5', sm: 'px-4' };

/** Class list for a button. A quiet button gets no horizontal padding; pass your own in className. */
export function buttonClasses(variant: ButtonVariant = 'outlined', size: ButtonSize = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], variant !== 'quiet' && padding[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export function Button({ variant = 'outlined', size = 'md', className, type = 'button', children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps & {
  href: string;
  external?: boolean;
  'aria-label'?: string;
};

/** A link that looks like a button. Use for navigation; use Button for actions. */
export function ButtonLink({ href, external, variant = 'outlined', size = 'md', className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
