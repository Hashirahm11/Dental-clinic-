import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/shared/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'champagne';
type ButtonSize = 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = ButtonBaseProps & {
  to: string;
  href?: never;
};

type AnchorButtonProps = ButtonBaseProps & {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
};

type NativeButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
    isLoading?: boolean;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white border border-accent hover:bg-accent-strong hover:border-accent-strong',
  secondary:
    'bg-surface-elevated text-accent border border-border-strong hover:bg-surface-sage hover:border-accent',
  outline:
    'bg-transparent text-accent border border-accent hover:bg-accent hover:text-white',
  champagne:
    'bg-accent-warm text-accent-warm-ink border border-accent-warm hover:bg-accent-warm-strong hover:border-accent-warm-strong',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'px-5 py-2.5 text-sm min-h-[42px]',
  lg: 'px-6 py-3 text-[15px] min-h-[46px]',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-[transform,background-color,border-color,color] duration-[var(--duration-fast)] ease-[var(--ease-out)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', children, className } = props;
  const combined = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={combined}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    return (
      <a href={props.href} target={props.target} rel={props.rel} className={combined}>
        {children}
      </a>
    );
  }

  const {
    variant: _variant,
    size: _size,
    children: _children,
    className: _className,
    isLoading,
    ...nativeProps
  } = props as NativeButtonProps;

  return (
    <button
      className={combined}
      aria-busy={isLoading}
      disabled={isLoading || nativeProps.disabled}
      {...nativeProps}
    >
      {children}
    </button>
  );
}
