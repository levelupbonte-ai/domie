import React from 'react';
import { LevelMovieLogo } from '../constants';

interface FooterDisclaimerProps {
  lang: string;
  onOpenSupport?: () => void;
  onOpenSettings?: (tab?: string) => void;
  onOpenLegal?: (doc: 'terms' | 'privacy') => void;
  onOpenAuth?: (view: 'view-main' | 'view-login' | 'view-signup' | 'view-key') => void;
  onNavigateCategory?: (cat: string) => void;
  onSearchQuery?: (query: string) => void;
  onOpenExternalApps?: () => void;
}

export const FooterDisclaimer: React.FC<FooterDisclaimerProps> = ({
  lang,
  onOpenSupport,
  onOpenLegal,
  onNavigateCategory,
}) => {
  const isFr = lang === 'fr';

  const handleNavigate = (category: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNavigateCategory?.(category);
  };

  const navLinks = isFr
    ? [
        { label: 'Films', category: 'movies' },
        { label: 'Séries', category: 'series' },
        { label: 'Animes', category: 'anime' },
        { label: 'Ma liste', category: 'watchlist' },
      ]
    : [
        { label: 'Movies', category: 'movies' },
        { label: 'Series', category: 'series' },
        { label: 'Anime', category: 'anime' },
        { label: 'My List', category: 'watchlist' },
      ];

  return (
    <footer
      id="main-footer"
      className="w-full mt-16 border-t border-white/[0.06] bg-[#060608] relative z-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-24 md:pb-10">
        {/* Top Row: Brand & Essential Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8">
          <div className="flex items-center gap-2.5">
            <LevelMovieLogo className="w-6 h-6 shrink-0" />
            <span className="text-lg font-extrabold tracking-wide leading-none">
              <span className="text-white">Dom</span>
              <span className="text-[#e86a24]">ie</span>
            </span>
          </div>

          <nav
            aria-label={isFr ? 'Navigation pied de page' : 'Footer navigation'}
            className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-sm text-white/55"
          >
            {navLinks.map((link) => (
              <button
                key={link.category}
                type="button"
                onClick={() => handleNavigate(link.category)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Row: Copyright & Minimal Legal Links */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.05] text-xs text-white/40">
          <p>© {new Date().getFullYear()} Domie. {isFr ? 'Tous droits réservés.' : 'All rights reserved.'}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal?.('terms')}
              className="hover:text-white/80 transition-colors cursor-pointer"
            >
              {isFr ? 'Conditions' : 'Terms'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal?.('privacy')}
              className="hover:text-white/80 transition-colors cursor-pointer"
            >
              {isFr ? 'Confidentialité' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenSupport?.()}
              className="hover:text-white/80 transition-colors cursor-pointer"
            >
              {isFr ? 'Aide' : 'Help'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
