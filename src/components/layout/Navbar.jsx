import { useState } from 'react';
import { Menu, X } from 'lucide-react';

import { NAVIGATION_ITEMS } from '../../constants/navigation.js';
import { AppearanceSwitch } from '../ui/AppearanceSwitch.jsx';
import { useScrollSpy } from '../../hooks/useScrollSpy.js';
import { profile } from '../../data/profile.js';
import { scrollToSection } from '../../utils/scroll.js';
import { cn } from '../../utils/cn.js';

// Module scope so useScrollSpy always receives the same array reference.
const SECTION_IDS = NAVIGATION_ITEMS.map((item) => item.sectionId);

const LINK_FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeSectionId = useScrollSpy(SECTION_IDS);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border-soft bg-background/70 backdrop-blur-lg">
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-4 px-6 md:px-8 xl:px-16">
        <a
          href="#hero"
          onClick={(event) => handleNavClick(event, 'hero')}
          className={cn(
            'min-w-0 truncate rounded-[var(--radius-small)] font-heading text-small font-semibold text-text sm:text-body',
            LINK_FOCUS
          )}
        >
          {profile.fullName}
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(event) => handleNavClick(event, item.sectionId)}
              aria-current={activeSectionId === item.sectionId ? 'true' : undefined}
              className={cn(
                'rounded-[var(--radius-small)] px-4 py-2 text-small font-medium transition-[transform,box-shadow] duration-default ease-in-out',
                LINK_FOCUS,
                activeSectionId === item.sectionId ? 'text-text' : 'text-text-secondary hover:text-text'
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <AppearanceSwitch />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className={cn(
            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-small)] text-text lg:hidden',
            LINK_FOCUS
          )}
        >
          {isOpen ? (
            <X size={22} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        inert={!isOpen}
        className={cn(
          'grid border-b border-border-soft bg-background/95 backdrop-blur-lg transition-[grid-template-rows] duration-default ease-in-out lg:hidden',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1 px-6 py-4">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(event) => handleNavClick(event, item.sectionId)}
                aria-current={activeSectionId === item.sectionId ? 'true' : undefined}
                className={cn(
                  'rounded-[var(--radius-small)] px-4 py-3 text-body font-medium',
                  LINK_FOCUS,
                  activeSectionId === item.sectionId ? 'bg-surface text-text' : 'text-text-secondary'
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex justify-center px-6 pb-6">
            <AppearanceSwitch />
          </div>
        </div>
      </div>
    </header>
  );
}
