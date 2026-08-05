import { profile } from './profile.js';
import { currentlyLearning } from './skills.js';

export const future = {
  academicStage: {
    intro: 'Actualmente me encuentro en la etapa práctica del programa:',
    program: profile.academicProgram,
    institution: profile.institution,
  },
  currentLearning: {
    technologies: currentlyLearning.technologies,
    note: 'Mi aprendizaje está enfocado en comprender las buenas prácticas detrás de cada tecnología, no únicamente en aprender nuevas herramientas.',
  },
  professionalObjective: [
    'Mi objetivo es continuar creciendo profesionalmente hasta convertirme en un Desarrollador Full Stack capaz de diseñar y desarrollar soluciones completas, mantenibles, escalables y enfocadas en el usuario.',
    'Busco construir una carrera basada en el aprendizaje continuo, las buenas prácticas y la calidad del software.',
  ],
  careerDirection: {
    intro: 'Durante los próximos años quiero:',
    goals: [
      'Consolidar mis conocimientos como desarrollador Full Stack',
      'Participar en proyectos reales de mayor complejidad',
      'Aprender nuevas arquitecturas y metodologías de desarrollo',
      'Continuar incorporando Inteligencia Artificial como herramienta de apoyo al desarrollo profesional',
      'Crecer dentro de equipos donde pueda seguir aprendiendo y aportando valor',
    ],
  },
};
