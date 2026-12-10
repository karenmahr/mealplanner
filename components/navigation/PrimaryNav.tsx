'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/recipes', label: 'Recipes' },
  { href: '/planner', label: 'Planner' },
] as const;

type PrimaryNavProps = {
  className?: string;
  onNavigate?: () => void;
};

export default function PrimaryNav({
  className = '',
  onNavigate,
}: PrimaryNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={`flex items-center gap-4 ${className}`}>
      {links.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={`nav-link${isActive ? ' nav-link-active' : ''}`}
            href={link.href}
            key={link.href}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
