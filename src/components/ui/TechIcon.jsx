import {
  AppWindow,
  Cloud,
  Code2,
  Crosshair,
  FileText,
  FlaskConical,
  Globe,
  Layers,
  Map,
  MapPin,
  MessageSquare,
  Package,
  Plug,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {
  siAngular,
  siBootstrap,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siMysql,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPostman,
  siQgis,
  siReact,
  siSpringboot,
} from 'simple-icons';

import { cn } from '../../utils/cn.js';

const BRAND_ICONS = {
  HTML: siHtml5,
  HTML5: siHtml5,
  Bootstrap: siBootstrap,
  QGIS: siQgis,
  CSS: siCss,
  JavaScript: siJavascript,
  PHP: siPhp,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Git: siGit,
  GitHub: siGithub,
  'IntelliJ IDEA': siIntellijidea,
  Postman: siPostman,
  React: siReact,
  Angular: siAngular,
  'Spring Boot': siSpringboot,

  Java: siOpenjdk,
};

const CONCEPT_ICONS = {
  'Visual Studio Code': Code2,
  NetBeans: AppWindow,
  'Jakarta EE': Server,
  'Java Web': Globe,
  'Arquitectura de Software': Layers,
  'Inteligencia Artificial aplicada al desarrollo de software': Sparkles,
  'Prompt Engineering': MessageSquare,
  'Computación en la nube': Cloud,
  DevOps: Workflow,
  'Pruebas de software': FlaskConical,

  Swing: AppWindow,
  'MySQL Connector/J': Plug,
  iTextPDF: FileText,
  MVC: Layers,
  PostGIS: MapPin,
  MapServer: Map,
  MS4W: Package,
  'mscross.js': Crosshair,
};

// Icono de tecnología con su color de marca. En monocromo los iconos se leen
// como una lista muerta.
export function TechIcon({ name, className }) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg role="img" viewBox="0 0 24 24" className={className} aria-hidden="true">
        <title>{brand.title}</title>
        <path d={brand.path} fill={`#${brand.hex}`} />
      </svg>
    );
  }

  const ConceptIcon = CONCEPT_ICONS[name];
  if (ConceptIcon) {
    return (
      <ConceptIcon
        className={cn('text-primary', className)}
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }

  return null;
}
