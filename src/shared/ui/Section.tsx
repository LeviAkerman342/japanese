import type { ReactNode } from 'react';
import cn from 'classnames';

interface Props {
  children: ReactNode;
  className?: string;
}

export const Section = ({ children, className }: Props) => {
  return (
    <section className={cn('px-6 md:px-12', className)}>
      {children}
    </section>
  );
};