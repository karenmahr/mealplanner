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
  'danger-outline': 'button-danger-outline',
  quiet: 'button-quiet',
  inverse: 'button-inverse',
};

export function ButtonLink({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`button-base ${variantClassNames[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}
