import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type TextLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  children: ReactNode;
  className?: string;
};

// Use for navigation within copy and card details; actions use Button instead.
export function TextLink({
  children,
  className = '',
  ...props
}: TextLinkProps) {
  return (
    <Link className={`text-link ${className}`.trim()} {...props}>
      {children}
    </Link>
  );
}
