import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'text';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  danger: 'button-danger',
  text: 'text-link',
};

export function Button({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const baseClassName = variant === 'text' ? '' : 'button-base';

  return (
    <button
      className={`${baseClassName} ${variantClassNames[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
