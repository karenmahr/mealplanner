'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useState } from 'react';

import PrimaryNav from './PrimaryNav';

type SiteHeaderProps = {
  authControls: ReactNode;
  userName?: string | null;
};

function UserProfile({ userName }: { userName: string }) {
  const initial = userName.trim().charAt(0).toUpperCase() || 'U';

  return (
    <div className="header-profile">
      <span aria-hidden="true" className="header-avatar">
        {initial}
      </span>
      <span className="min-w-0">
        <span className="header-profile-label">Signed in as</span>
        <span className="header-profile-name">{userName}</span>
      </span>
    </div>
  );
}

export default function SiteHeader({
  authControls,
  userName,
}: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isAuthenticated = Boolean(userName);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="page-shell">
        <div className="flex min-h-18 items-center justify-between gap-4 py-3">
          <Link
            className="font-display text-lg font-bold text-[#1F2937]"
            href="/"
          >
            Meal Planner
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <PrimaryNav />
            <div className="flex items-center gap-3 border-l border-stone-200 pl-5">
              {isAuthenticated ? <UserProfile userName={userName!} /> : null}
              <div className="flex items-center gap-1">{authControls}</div>
            </div>
          </div>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="button-base button-secondary menu-toggle md:hidden"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="20"
              viewBox="0 0 24 24"
              width="20"
            >
              <path
                d={
                  isMenuOpen
                    ? 'M6 6l12 12M18 6L6 18'
                    : 'M4 7h16M4 12h16M4 17h16'
                }
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </div>

        {isMenuOpen ? (
          <div
            className="border-t border-stone-200 py-3 md:hidden"
            id="mobile-navigation"
          >
            <PrimaryNav
              className="mobile-nav flex-col items-stretch gap-1"
              onNavigate={closeMenu}
            />
            {isAuthenticated ? (
              <div className="mobile-account mt-3 border-t border-stone-200 pt-3">
                <UserProfile userName={userName!} />
                <div className="mobile-auth-controls">{authControls}</div>
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-1 border-t border-stone-200 pt-3">
                {authControls}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </header>
  );
}
