import { ArrowUp, Mail } from 'lucide-react';

import { NAVIGATION_ITEMS } from '../../constants/navigation.js';
import { Container } from '../ui/Container.jsx';
import { Divider } from '../ui/Divider.jsx';
import { GithubIcon } from '../ui/GithubIcon.jsx';
import { LinkedinIcon } from '../ui/LinkedinIcon.jsx';
import { SocialButton } from '../ui/SocialButton.jsx';
import { profile } from '../../data/profile.js';
import { social } from '../../data/social.js';
import { scrollToSection, scrollToTop } from '../../utils/scroll.js';
import { cn } from '../../utils/cn.js';

const SOCIAL_LINKS = [
  { icon: Mail, label: 'Correo electrónico', href: `mailto:${social.email}` },
  { icon: GithubIcon, label: 'GitHub', href: social.github },
  { icon: LinkedinIcon, label: 'LinkedIn', href: social.linkedin },
];

const LINK_FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-soft">
      <Container className="flex flex-col gap-12 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-body font-semibold text-text">{profile.fullName}</p>
            <p className="max-w-[40ch] text-small text-text-secondary">{profile.professionalIdentity}</p>
          </div>

          <nav aria-label="Navegación rápida" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className={cn('rounded-[var(--radius-small)] text-small text-text-secondary hover:text-text', LINK_FOCUS)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((item) => (
              <SocialButton key={item.label} icon={item.icon} label={item.label} href={item.href} />
            ))}
          </div>
        </div>

        <Divider />

        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-caption text-text-muted">
            © {year} {profile.fullName}. Todos los derechos reservados.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className={cn(
              'inline-flex items-center gap-2 rounded-[var(--radius-small)] text-caption font-medium text-text-secondary hover:text-text',
              LINK_FOCUS
            )}
          >
            Volver arriba
            <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
