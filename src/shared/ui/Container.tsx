import type { ReactNode } from 'react';
import cn from 'classnames';

interface Props {
  children: ReactNode;
  className?: string;
}

export const Container = ({ children, className }: Props) => {
  return (
    <div className={cn('max-w-7xl mx-auto px-6 md:px-12', className)}>
      {children}
    </div>
  );
};