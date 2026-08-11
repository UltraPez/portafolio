import { ArrowRight, ChevronDown, Mail } from 'lucide-react';

import { about } from '../../data/about.js';
import { future } from '../../data/future.js';
import { profile } from '../../data/profile.js';
import { projects } from '../../data/projects.js';
import {
  artificialIntelligence,
  currentlyLearning,
  exploring,
  skillCategories,
} from '../../data/skills.js';
import { social } from '../../data/social.js';
import { timeline } from '../../data/timeline.js';
import { Badge } from '../ui/Badge.jsx';
import { Button } from '../ui/Button.jsx';
import { Card } from '../ui/Card.jsx';
import { GithubIcon } from '../ui/GithubIcon.jsx';
import { LinkedinIcon } from '../ui/LinkedinIcon.jsx';
import { TechChip } from '../ui/TechChip.jsx';
import { alpha } from '../../utils/alpha.js';

// El contenido de cada panel, uno por sección.
//
// BODIES (al final) mapea el id de sección a su componente. Este fichero
// exporta un único binding para que Fast Refresh siga funcionando.

const HEADING = 'font-heading text-body font-semibold leading-snug text-text';
const BODY = 'text-small leading-[1.75] text-text-secondary';
const LABEL =
  'font-heading text-caption font-semibold uppercase tracking-[0.08em] text-text-secondary';

function AccentHeading({ accent, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className={HEADING}>{children}</h3>
      <span
        className="h-0.5 w-10 rounded-[var(--radius-pill)]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
    </div>
  );
}

function AccentItem({ accent, children }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[var(--radius-pill)]"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <span className={BODY}>{children}</span>
    </li>
  );
}

function AboutPanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-l-2 pl-4" style={{ borderColor: accent }}>
        <p className={LABEL}>{profile.professionalIdentity}</p>
        <p className="text-body leading-relaxed text-text">{profile.coreMessage}</p>
      </div>
      <div className="flex flex-col gap-3">
        {about.story.map((sentence) => (
          <p key={sentence} className={BODY}>
            {sentence}
          </p>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="primary">{profile.location}</Badge>
        <Badge>{profile.currentStatus}</Badge>
      </div>
    </div>
  );
}

function PhilosophyPanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <Card variant="featured" className="flex flex-col gap-2">
        {about.philosophy.map((sentence) => (
          <p key={sentence} className="text-small leading-[1.75] text-text">
            {sentence}
          </p>
        ))}
      </Card>

      <div className="flex flex-col gap-3">
        <AccentHeading accent={accent}>Valores</AccentHeading>
        <div className="flex flex-wrap gap-2">
          {about.values.map((value) => (
            <Badge key={value} variant="primary">
              {value}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectPanel({ accent, projectId }) {
  const project = projects.find((entry) => entry.id === projectId);
  if (!project) return null;

  return (
    <div className="flex flex-col gap-4">
      <Badge variant="success" className="self-start">
        {project.status}
      </Badge>

      <div className="flex flex-col gap-1">
        <p className={LABEL}>Problema</p>
        <p className={BODY}>{project.businessProblem}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className={LABEL}>Solución</p>
        <p className={BODY}>{project.solution}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className={LABEL}>Impacto</p>
        <p className={BODY}>{project.impact}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className={LABEL}>Aprendizaje</p>
        <p className={BODY}>{project.learning.intro}</p>
        <ul className="flex flex-col gap-1.5">
          {project.learning.points.map((point) => (
            <AccentItem key={point} accent={accent}>
              {point}
            </AccentItem>
          ))}
        </ul>
        <p className={BODY}>{project.learning.closing}</p>
      </div>

      <div className="flex flex-col gap-2">
        <p className={LABEL}>Tecnologías</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechChip key={technology} name={technology} />
          ))}
        </div>
      </div>

      {/* Los enlaces son opcionales: mientras un proyecto no tenga repositorio
          publicado, no se pinta el botón. Un botón sin destino se ve igual que
          uno bueno y no hace nada al pulsarlo. En su lugar se puede explicar
          por qué con `githubNote`. */}
      {(project.githubUrl || project.demoUrl || project.githubNote) && (
        <div className="flex flex-col gap-2">
          {(project.githubUrl || project.demoUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.githubUrl && (
                <Button variant="secondary" href={project.githubUrl}>
                  Ver repositorio
                </Button>
              )}
              {project.demoUrl && <Button href={project.demoUrl}>Ver demo</Button>}
            </div>
          )}
          {project.githubNote && (
            <p className="text-caption text-text-muted">{project.githubNote}</p>
          )}
        </div>
      )}
    </div>
  );
}

function JourneyPanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <p className={BODY}>{timeline.intro}</p>
      <ol className="relative flex list-none flex-col gap-6">
        <div
          className="absolute left-2 top-2 h-full w-px"
          style={{ backgroundColor: alpha(accent, 33) }}
          aria-hidden="true"
        />
        {timeline.milestones.map((milestone) => (
          <li key={milestone.id} className="relative flex flex-col gap-1 pl-10">
            <span
              className="absolute left-2 top-2 h-3 w-3 -translate-x-1/2 rounded-[var(--radius-pill)]"
              style={{ backgroundColor: accent, boxShadow: `0 0 12px ${accent}` }}
              aria-hidden="true"
            />
            <h3 className="font-heading text-small font-semibold text-text">{milestone.title}</h3>
            <p className="text-small leading-[1.7] text-text-secondary">{milestone.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FuturePanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <AccentHeading accent={accent}>Objetivo profesional</AccentHeading>
        {future.professionalObjective.map((sentence) => (
          <p key={sentence} className={BODY}>
            {sentence}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <AccentHeading accent={accent}>Próximos pasos</AccentHeading>
        <ul className="flex flex-col gap-2">
          {future.careerDirection.goals.map((goal) => (
            <li key={goal} className="flex items-start gap-2">
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="mt-1 shrink-0"
                style={{ color: accent }}
              />
              <span className={BODY}>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      <Card className="flex flex-col gap-2">
        <AccentHeading accent={accent}>Inteligencia Artificial</AccentHeading>
        <p className="text-small leading-[1.7] text-text-secondary">
          {artificialIntelligence.summary}
        </p>
        <p className="font-medium text-text">{artificialIntelligence.principle}</p>
      </Card>

      <div className="flex flex-col gap-2">
        <p className={LABEL}>Etapa actual</p>
        <p className="font-medium text-text">{future.academicStage.program}</p>
        <p className="text-small text-text-secondary">{future.academicStage.institution}</p>
      </div>
    </div>
  );
}

const CONTACT_LINKS = [
  { icon: Mail, label: social.email, href: `mailto:${social.email}` },
  { icon: GithubIcon, label: 'GitHub', href: social.github },
  { icon: LinkedinIcon, label: 'LinkedIn', href: social.linkedin },
];

function ContactPanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <p className={BODY}>
        La forma más rápida de llegar a mí es el correo. Respondo a todo lo que llega.
      </p>

      <div className="flex flex-col gap-2">
        {CONTACT_LINKS.map((link) => {
          const isExternal = /^https?:\/\//.test(link.href);
          return (
            <a
              key={link.label}
              href={link.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="group inline-flex items-center gap-3 rounded-[var(--radius-large)] border border-border-soft px-4 py-3 text-body text-text-secondary transition-colors hover:border-border-strong hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)]"
                style={{ backgroundColor: alpha(accent, 12), color: accent }}
                aria-hidden="true"
              >
                <link.icon size={19} strokeWidth={2} />
              </span>
              <span className="min-w-0 break-words">{link.label}</span>
            </a>
          );
        })}
      </div>

      <div className="flex flex-col gap-2">
        <p className={LABEL}>Idiomas</p>
        {about.languages.map((language) => (
          <p key={language.name} className="text-small text-text-secondary">
            <span className="text-text">{language.name}</span> — {language.level}
          </p>
        ))}
      </div>
    </div>
  );
}

function SkillCategoryPanel({ accent, focusId }) {
  const category = skillCategories.find((entry) => entry.id === focusId);
  if (!category) return null;

  const others = skillCategories.filter((entry) => entry.id !== focusId);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <AccentHeading accent={accent}>{category.name}</AccentHeading>
        <div className="flex flex-wrap gap-2">
          {category.technologies.map((technology) => (
            <TechChip key={technology} name={technology} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className={LABEL}>En los otros bancos</p>
        <p className={BODY}>{others.map((entry) => entry.name).join(' · ')}</p>
      </div>
    </div>
  );
}

function ForgingPanel({ accent }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <AccentHeading accent={accent}>{currentlyLearning.title}</AccentHeading>
        <p className={BODY}>{currentlyLearning.intro}</p>
        <div className="flex flex-wrap gap-2">
          {currentlyLearning.technologies.map((technology) => (
            <TechChip key={technology} name={technology} />
          ))}
        </div>
        <p className={BODY}>{currentlyLearning.note}</p>
      </div>

      <div className="flex flex-col gap-3">
        <AccentHeading accent={accent}>{exploring.title}</AccentHeading>
        <p className={BODY}>{exploring.intro}</p>
        <div className="flex flex-wrap gap-2">
          {exploring.technologies.map((technology) => (
            <TechChip key={technology} name={technology} />
          ))}
        </div>
        <p className={BODY}>{exploring.note}</p>
      </div>

      <div className="flex flex-col gap-3">
        <AccentHeading accent={accent}>{artificialIntelligence.title}</AccentHeading>
        <p className={BODY}>{artificialIntelligence.summary}</p>
        <p className={BODY}>{artificialIntelligence.goalsIntro}</p>
        <ul className="flex flex-col gap-2">
          {artificialIntelligence.goals.map((goal) => (
            <AccentItem key={goal} accent={accent}>
              {goal}
            </AccentItem>
          ))}
        </ul>
        <Card className="flex flex-col gap-2">
          <p className={BODY}>{artificialIntelligence.principle}</p>
        </Card>
      </div>
    </div>
  );
}

const BODIES = {
  about: AboutPanel,
  project: ProjectPanel,
  philosophy: PhilosophyPanel,
  skillCategory: SkillCategoryPanel,
  forging: ForgingPanel,
  journey: JourneyPanel,
  future: FuturePanel,
  contact: ContactPanel,
};

export function ScenePanelBody({ sectionId, accent, projectId, focusId }) {
  const Body = BODIES[sectionId];

  return Body ? <Body accent={accent} projectId={projectId} focusId={focusId} /> : null;
}
