export default {
  global: {
    Name: 'Verificación del expediente electrónico, transferencia y cierre documental',
    Description:
      'Este componente enseña a verificar un expediente electrónico y a sustentar su transferencia o cierre. El aprendiz contrasta índice, metadatos, versiones, firma, accesos y preservación, concilia el inventario con el sistema, controla la preparación de las unidades y decide con evidencia, sin delegar en la IA.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'El reto integrador: el expediente EJ-047 bajo revisión',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Cómo se razona en este componente',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Roles y responsabilidades en la revisión',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Mapa de evidencias del reto',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Gestión del expediente electrónico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Contextualización: la revisión electrónica de EJ-047',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Documentos y expediente electrónico',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'SGDEA, metadatos y trazabilidad',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Mensajes de datos, firma e integridad',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Preservación, acceso y análisis asistido',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Verificación para transferencia y cierre documental',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Contextualización: EJ-047 en la relación de transferencia',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Ciclo vital y transferencias',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Inventario FUID y conciliación',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Preparación y preservación',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Verificación y decisión de cierre',
            hash: 't_3_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/12290000_CF02_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Alerta',
      significado:
        'señal automatizada o situación inicial que orienta una revisión pero no la concluye.',
    },
    {
      termino: 'Conciliación',
      significado:
        'comparación de dos registros que describen lo mismo y explicación documentada de cada diferencia.',
    },
    {
      termino: 'Disposición final',
      significado:
        'decisión aplicada al agotarse la retención: conservar, seleccionar o eliminar.',
    },
    {
      termino: 'Expediente electrónico',
      significado:
        'conjunto de documentos electrónicos de un mismo trámite, organizados y relacionados entre sí.',
    },
    {
      termino: 'Firma digital',
      significado:
        'valor numérico ligado a la clave del firmante y al contenido, que permite verificar origen e inalterabilidad.',
    },
    {
      termino: 'Firma electrónica',
      significado:
        'método (código, contraseña, dato biométrico, clave) que identifica al firmante de un mensaje de datos.',
    },
    {
      termino: 'FUID',
      significado:
        ' Formato Único de Inventario Documental, con el que se inventarían los documentos para su control.',
    },
    {
      termino: 'Historial de versiones',
      significado:
        'registro de las modificaciones de un documento, con persona y momento.',
    },
    {
      termino: 'Huella digital',
      significado:
        'cadena calculada del contenido de un archivo; cambia si el archivo cambia.',
    },
    {
      termino: 'Mensaje de datos',
      significado:
        'información generada, enviada, recibida o almacenada por medios electrónicos o similares.',
    },
    {
      termino: 'Metadatos',
      significado:
        'datos que describen un documento y su contexto: productor, fecha, versión, usuario.',
    },
    {
      termino: 'Preservación digital',
      significado:
        'políticas, estrategias y procesos para asegurar la permanencia, integridad y acceso de documentos electrónicos.',
    },
    {
      termino: 'SGDEA',
      significado: ' Sistema de Gestión de Documentos Electrónicos de Archivo.',
    },
    {
      termino: 'Transferencia',
      significado:
        'paso de documentos de una fase del archivo a otra: primaria (gestión a central) o secundaria (central a histórico).',
    },
    {
      termino: 'Índice electrónico',
      significado:
        'relación ordenada de las piezas de un expediente electrónico, que se firma al cerrar.',
    },
  ],
  referencias: [
    {
      referencia:
        'Archivo General de la Nación. (2017). Modelo de requisitos para la implementación de un sistema de gestión de documentos electrónicos de archivo. ',
      link: 'https://www.archivogeneral.gov.co/sites/default/files/Estructura_Web/5_Consulte/Recursos/Publicacionees/ModeloDeRequisitosSGDEA.pdf',
    },
    {
      referencia:
        'Archivo General de la Nación. (2018). Fundamentos de preservación digital a largo plazo. ',
      link: 'https://www.archivogeneral.gov.co/sites/default/files/Estructura_Web/5_Consulte/Recursos/Publicacionees/FundamentosPreservacionLargoPlazo.pdf',
    },
    {
      referencia:
        'Archivo General de la Nación. (2021). Guía de lineamientos técnicos para transferencias documentales secundarias. ',
      link: 'https://www.archivogeneral.gov.co/sites/default/files/Estructura_Web/5_Consulte/Recursos/Publicacionees/GUIA%20DE%20LINEAMIENTOS%20TECNICOS%20PARA%20TRANSFERENCIAS%20DOCUMENTALES%20SECUNDARIAS.pdf',
    },
    {
      referencia:
        'Archivo General de la Nación. (2024). Acuerdo 001 de 2024, por el cual se establece el Acuerdo Único de la Función Archivística (Diario Oficial n.º 52.723). ',
      link: 'https://normativa.archivogeneral.gov.co/acuerdo-no-001-del-2024/',
    },
    {
      referencia:
        'Congreso de Colombia. (1999). Ley 527 de 1999, por medio de la cual se define y reglamenta el acceso y uso de los mensajes de datos, del comercio electrónico y de las firmas digitales. ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=4276',
    },
    {
      referencia:
        'Congreso de Colombia. (2000). Ley 594 de 2000, por medio de la cual se dicta la Ley General de Archivos. ',
      link: 'https://normativa.archivogeneral.gov.co/ley-594-de-2000/',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2021). Protocolo para la gestión de documentos electrónicos, digitalización y conformación del expediente (versión 02). ',
      link: 'https://www.ramajudicial.gov.co/web/centro-de-documentacion-judicial/gestion-de-documentos-electronicos',
    },
    {
      referencia:
        'Consejo Superior de la Judicatura. (2024). Acuerdo PCSJA24-12243, por el cual se adoptan lineamientos para el uso de la inteligencia artificial en la Rama Judicial. ',
      link: 'https://actosadministrativos.ramajudicial.gov.co',
    },
    {
      referencia:
        'Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D. y Ho, D. E. (2025). Hallucination-free? Assessing the reliability of leading AI legal research tools. Journal of Empirical Legal Studies, 22(2), 216-242. ',
      link: 'https://doi.org/10.1111/jels.12413',
    },
    {
      referencia:
        'Presidencia de la República. (2012). Decreto 2364 de 2012, por medio del cual se reglamenta el artículo 7 de la Ley 527 de 1999, sobre la firma electrónica. ',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=50583',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Ana Catalina Córdoba',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carlos Julián Ramírez Benítez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Jhon Jairo Urueta Alvarez ',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Jose Eduardo Solano Rivero',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
