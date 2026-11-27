USE unimayor;
/* =========================================================
   INSERT DE LAS TABLAS DE ESTUDIANTE 
========================================================= */

INSERT INTO estudiante (
    nombre_estudiante,
    codigo_estudiante,
    programa_estudiante,
    facultad_estudiante,
    correo_estudiante,
    semestre_estudiante,
    puntos_acumulados
)
VALUES

(
    'Juan Camilo Ortiz Paz',
    50124031,
    'Tecnologia Desarrollo de Software',
    'Ingenieria',
    'jc.ortiz@unimayor.edu.co',
    '5',
    0
),

(
    'Valentina Gomez Ruiz',
    50124032,
    'Arquitectura',
    'Arte y Diseño',
    'v.gomez@unimayor.edu.co',
    '6',
    0
),

(
    'Andres Felipe Solarte',
    50124033,
    'Administracion de Empresas',
    'Ciencias Sociales',
    'af.solarte@unimayor.edu.co',
    '7',
    0
),

(
    'Laura Sofia Mera',
    50124034,
    'Comunicacion Social',
    'Ciencias Sociales',
    'ls.mera@unimayor.edu.co',
    '4',
    0
),

(
    'Karol Tatiana Ibarra Narvaez',
    5014030,
    'Tecnologia Desarrollo de Software',
    'Ingenieria',
    'kt.ibarra@unimayor.edu.co',
    '4',
    0
);

/* =========================================================
   INSERTAR USUARIOS
========================================================= */

INSERT INTO usuario (
    nombre_usuario,
    correo_usuario,
    contrasena_usuario,
    rol_usuario
)
VALUES

(
    'Director General',
    'director@unimayor.edu.co',
    NULL,
    'Administrador'
),

(
    'Coordinador Bienestar',
    'bienestar@unimayor.edu.co',
    NULL,
    'Coordinador'
),

(
    'Auxiliar Eventos',
    'eventos@unimayor.edu.co',
    NULL,
    'Auxiliar'
),

(
    'Administrador Sistema',
    'admin@unimayor.edu.co',
    NULL,
    'Administrador'
),

(
    'Coordinador Cultura',
    'cultura@unimayor.edu.co',
    NULL,
    'Coordinador'
),

(
    'Coordinador Deportes',
    'deportes@unimayor.edu.co',
    NULL,
    'Coordinador'
),

(
    'Coordinador Desarrollo Humano',
    'desarrollohumano@unimayor.edu.co',
    NULL,
    'Coordinador'
),

(
    'Auxiliar Bienestar',
    'auxbienestar@unimayor.edu.co',
    NULL,
    'Auxiliar'
),

(
    'Auxiliar Cultura',
    'auxcultura@unimayor.edu.co',
    NULL,
    'Auxiliar'
),

(
    'Auxiliar Deportes',
    'kt.ibarra@unimayor.edu.co',
    NULL,
    'Auxiliar'
);

/* =========================================================
   INSERTAR AREAS
========================================================= */

INSERT INTO area (
    nombre_area,
    descripcion_area,
    linea_estrategica,
    id_usuario_responsable
)
VALUES

(
    'Salud',
    'Garantizar acompañamiento en salud física y emocional.',
    'Línea 2',
    1
),

(
    'Cultura',
    'Fomentar la expresión artística y cultural.',
    'Línea 2',
    2
),

(
    'Desarrollo Humano',
    'Facilitar el autoconocimiento y liderazgo.',
    'Línea 2',
    2
),

(
    'Desarrollo Socioeconómico',
    'Apoyos económicos a población vulnerable.',
    'Línea 3',
    1
),

(
    'Deporte y Recreación',
    'Promover bienestar físico y recreativo.',
    'Línea 2',
    3
);

/* =========================================================
   INSERTAR ACTIVIDADES
========================================================= */

INSERT INTO actividad (
    nombre_actividad,
    descripcion_actividad,
    fecha_actividad,
    localizacion_actividad,
    puntos_actividad,
    id_area
)
VALUES

(
    'Taller de Primeros Auxilios',
    'Capacitación básica en atención de emergencias y primeros auxilios para estudiantes.',
    '2026-07-10',
    'Salón de Bienestar',
    10,
    1
),

(
    'Presentación de Danza Folclórica',
    'Actividad cultural enfocada en la promoción de las tradiciones artísticas regionales.',
    '2026-07-15',
    'Auditorio Principal',
    15,
    2
),

(
    'Sesión de Coaching Grupal',
    'Fortalecimiento de habilidades personales, liderazgo y trabajo en equipo.',
    '2026-07-18',
    'Centro de Desarrollo',
    20,
    3
),

(
    'Feria de Empleabilidad',
    'Orientación laboral y empresarial para estudiantes y egresados.',
    '2026-07-22',
    'Plaza Central',
    5,
    4
),

(
    'Campeonato Interfacultades',
    'Competencia deportiva institucional entre facultades.',
    '2026-07-25',
    'Canchas Deportivas',
    25,
    5
);

/* =========================================================
   INSERTAR PARTICIPACIONES
========================================================= */

INSERT INTO participacion (
    fecha_participacion,
    tipo_participacion,
    id_actividad,
    id_estudiante
)
VALUES

(
    '2026-07-10',
    'Participante',
    1,
    1
),

(
    '2026-07-15',
    'Participante',
    2,
    2
),

(
    '2026-07-18',
    'Expositor',
    3,
    3
),

(
    '2026-07-22',
    'Representante',
    4,
    4
),

(
    '2026-07-25',
    'Participante',
    5,
    5
);
/* =========================================================
   ONSERT  DE CATALOGO
========================================================= */

INSERT INTO catalogo (
    nombre_catalogo,
    descripcion_catalogo
)
VALUES

(
    'Catálogo Institucional',
    'Beneficios y productos institucionales para estudiantes.'
),

(
    'Catálogo Deportivo',
    'Artículos deportivos y recreativos.'
),

(
    'Catálogo Tecnológico',
    'Productos tecnológicos para apoyo académico.'
);

/* =========================================================
   PRODUCTOS INSTITUCIONALES UNIMAYOR
========================================================= */

INSERT INTO producto (
    id_catalogo,
    nombre_producto,
    descripcion_producto,
    puntos_requeridos,
    stock_producto,
    imagen_producto
)
VALUES

(
    1,
    'Chaqueta Unimayor',
    'Chaqueta institucional marca Unimayor elaborada en material resistente y cómoda para actividades académicas y deportivas.',
    300,
    10,
    'chaqueta_unimayor.png'
),

(
    1,
    'Premio Personalizado',
    'Reconocimiento especial personalizado para estudiantes destacados por su participación y compromiso institucional.',
    500,
    5,
    'premio_personalizado.png'
),

(
    1,
    'Uniforme de Microfútbol Unimayor',
    'Uniforme oficial de microfútbol marca Unimayor compuesto por camiseta, pantaloneta y medias deportivas.',
    450,
    8,
    'uniforme_microfutbol.png'
);
/* =========================================================
   INSERTAR CRITERIOS DE PUNTUACIÓN
========================================================= */

INSERT INTO criterioPuntuacion (
    nombre,
    descripcion,
    puntos
)
VALUES

(
    'Participación Constante',
    'Participó activamente durante toda la actividad programada.',
    10
),

(
    'Llegada Puntual',
    'Asistió a la actividad dentro del horario establecido.',
    5
),

(
    'Representación Institucional',
    'Representó a la institución en eventos académicos, culturales o deportivos.',
    20
),

(
    'Liderazgo',
    'Demostró capacidad de liderazgo y organización durante la actividad.',
    15
),

(
    'Trabajo en Equipo',
    'Participó colaborativamente con otros estudiantes en el desarrollo de la actividad.',
    8
),

(
    'Apoyo Logístico',
    'Brindó apoyo en la organización y logística del evento.',
    12
),

(
    'Expositor',
    'Participó como expositor o conferencista en una actividad institucional.',
    25
),

(
    'Monitor de Actividad',
    'Apoyó el desarrollo y seguimiento de la actividad como monitor.',
    15
),

(
    'Entrega de Evidencias',
    'Entregó oportunamente evidencias o productos solicitados.',
    7
),

(
    'Participación Destacada',
    'Obtuvo reconocimiento por desempeño sobresaliente durante la actividad.',
    30
);