import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type BackLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  children: ReactNode;
  className?: string;
};

// Keeps return navigation visually quieter than page actions.
export function BackLink({
  children,
  className = '',
  ...props
}: BackLinkProps) {
  return (
    <Link className={`back-link ${className}`.trim()} {...props}>
      <span aria-hidden="true">←</span>
      {children}
    </Link>
  );
}
