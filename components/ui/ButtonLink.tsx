import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import type { ButtonVariant } from './Button';

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  danger: 'button-danger',
  text: 'text-link',
};

export function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  const baseClassName = variant === 'text' ? '' : 'button-base';

  return (
    <Link
      className={`${baseClassName} ${variantClassNames[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}
