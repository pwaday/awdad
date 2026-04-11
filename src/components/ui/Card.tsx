import type { ReactNode } from 'react';

type CardPadding = 'sm' | 'md' | 'lg';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: CardPadding;
}

const paddingClasses: Record<CardPadding, string> = {
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export default function Card({
  children,
  className = '',
  onClick,
  padding = 'md',
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-surface rounded-2xl shadow-sm
        ${paddingClasses[padding]}
        ${onClick ? 'cursor-pointer hover:shadow-md active:scale-[0.99] transition-all duration-150' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
