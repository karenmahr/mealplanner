import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant =
  'primary' | 'secondary' | 'danger' | 'danger-outline' | 'quiet' | 'inverse';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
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

export function Button({
  children,
  className = '',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`button-base ${variantClassNames[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
