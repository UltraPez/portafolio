export const projects = [
  {
    id: 'medired',
    name: 'MEDIRED',
    status: 'Completado',

    businessProblem:
      'El centro de salud necesitaba una herramienta para administrar de forma organizada la información de sus usuarios, controlar sus estados y roles, y generar reportes sobre los registros del sistema.',

    solution:
      'Se desarrolló MEDIRED, una aplicación de escritorio para la administración de usuarios de un centro de salud. El sistema cuenta con módulos para registrar usuarios, consultar y gestionar su estado, asignar roles y generar reportes. Los reportes pueden filtrarse por rango de fechas y exportarse en formato PDF.',

    impact:
      'Se centralizó la administración de los usuarios del sistema en una única aplicación, facilitando el registro, consulta y actualización de la información, así como la gestión de roles y la generación de reportes para consulta administrativa.',

    technologies: ['Java', 'Swing', 'MySQL', 'MySQL Connector/J', 'iTextPDF', 'MVC'],

    githubUrl: null,
    demoUrl: null,

    learning: {
      intro:
        'Este proyecto permitió aplicar Java en el desarrollo de una aplicación de escritorio orientada a resolver necesidades administrativas de una organización.',

      points: [
        'Aprendí a estructurar una aplicación utilizando el patrón Modelo-Vista-Controlador (MVC).',
        'Fortalecí mis conocimientos de Java Swing para construir interfaces gráficas de escritorio.',
        'Aprendí a conectar una aplicación Java con una base de datos MySQL.',
        'Trabajé con operaciones de registro, consulta y actualización de información almacenada en una base de datos.',
        'Implementé gestión de roles y estados para controlar la información de los usuarios.',
        'Aprendí a generar y exportar reportes en formato PDF utilizando iTextPDF.',
      ],

      closing:
        'El proyecto permitió integrar interfaz gráfica, lógica de negocio, persistencia de datos y generación de reportes en una aplicación funcional.',
    },
  },

  {
    id: 'geovisor',
    name: 'Geovisor',
    status: 'Completado',

    businessProblem:
      'La gestión y consulta de información relacionada con accidentes, solicitudes ciudadanas y elementos de la infraestructura vial requería una herramienta que permitiera visualizar la información geográficamente y administrar los diferentes tipos de solicitudes de forma centralizada.',

    solution:
      'Se desarrolló un GeoVisor web integrado con un sistema de gestión de solicitudes, permitiendo registrar, consultar, actualizar y visualizar información georreferenciada sobre un mapa. Se implementaron módulos para usuarios, roles, permisos, solicitudes, PQRSF, señalización, reductores, vías públicas y reportes de accidentes, utilizando PostgreSQL con PostGIS para almacenar las geometrías y MapServer para la publicación de información cartográfica.',

    impact:
      'Se centralizó la gestión de información relacionada con la accidentalidad vial y las solicitudes sobre infraestructura vial, facilitando su consulta mediante una interfaz web y su representación geográfica sobre el mapa. Además, se incorporó control de acceso mediante roles y permisos para diferenciar las operaciones disponibles para ciudadanos, funcionarios y administradores.',

    technologies: [
      'PHP',
      'JavaScript',
      'HTML5',
      'CSS',
      'Bootstrap',
      'PostgreSQL',
      'PostGIS',
      'MapServer',
      'QGIS',
      'MS4W',
      'mscross.js',
    ],

    githubUrl: null,
    demoUrl: null,

    learning: {
      intro:
        'Este proyecto permitió aplicar conocimientos de desarrollo web y sistemas de información geográfica en un proyecto completo.',

      points: [
        'Aprendí a integrar una aplicación web con PostgreSQL y PostGIS para almacenar y consultar información georreferenciada.',
        'Aprendí a trabajar con MapServer y QGIS para publicar y visualizar información cartográfica.',
        'Fortalecí mis conocimientos de PHP, JavaScript, AJAX y desarrollo de interfaces web con Bootstrap.',
        'Aprendí a implementar sistemas de roles y permisos para controlar el acceso a diferentes funcionalidades.',
        'Trabajé con información espacial utilizando geometrías POINT y el sistema de referencia EPSG:4326.',
        'Comprendí mejor la integración entre frontend, backend, base de datos y servidor cartográfico en una aplicación web.',
      ],

      closing:
        'El proyecto me permitió comprender de forma práctica cómo construir e integrar un sistema web con componentes geográficos, desde el almacenamiento de datos espaciales hasta su visualización e interacción en el mapa.',
    },
  },
];
