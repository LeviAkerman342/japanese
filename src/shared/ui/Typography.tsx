
import type { ReactNode } from 'react';
import cn from 'classnames';

type Variant = 'h1' | 'h2' | 'h3' | 'body';

interface Props {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

const styles: Record<Variant, string> = {
  h1: 'text-6xl md:text-8xl font-light tracking-wider',
  h2: 'text-5xl md:text-7xl font-light tracking-wider',
  h3: 'text-3xl md:text-4xl font-medium',
  body: 'text-base md:text-lg leading-relaxed',
};

export const Typography = ({ variant = 'body', children, className }: Props) => {
  const Tag = variant === 'body' ? 'p' : variant;

  return (
    // @ts-ignore
    <Tag className={cn(styles[variant], className)}>
      {children}
    </Tag>
  );
};