import type { ReactNode } from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  size?: BadgeSize;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'bg-green-bg text-green-primary',
  warning: 'bg-amber-light text-amber-900',
  danger: 'bg-danger-light text-danger',
  info: 'bg-teal-light text-teal',
  neutral: 'bg-surface-elevated text-text-secondary',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
};

export default function Badge({
  variant = 'neutral',
  children,
  size = 'md',
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full font-medium leading-none
        ${variantClasses[variant]}
        ${sizeClasses[size]}
      `}
    >
      {children}
    </span>
  );
}
