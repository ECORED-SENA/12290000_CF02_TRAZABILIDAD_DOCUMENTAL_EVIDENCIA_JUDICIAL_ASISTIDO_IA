<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Gestión del expediente electrónico
      .row.mb-4
        .col-12.bg-c12.shadow-lg
          .row.align-items-center
            .col-lg-8(data-aos="fade-left")
              .p-4
                .row.align-items-center
                  .col-md-auto.mb-3.mb-md-0
                    figure
                      img(src="@/assets/curso/temas/t2/img6.svg", alt="", style="max-width: 60px").m-auto
                  .col
                    p.mb-0 Este capítulo desarrolla la revisión del expediente electrónico EJ-047, desde la correspondencia entre piezas e índice hasta la preservación, el acceso y la revisión crítica de las alertas automatizadas.
            .col-lg-4(data-aos="fade-right")
              figure
                img(src="@/assets/curso/temas/t2/img5.svg", alt="", style="max-width: 330px").m-auto
      Separador
      #t_2_1
      .titulo-segundo.color-acento-botones
        h2 2.1 Contextualización: la revisión electrónica de EJ-047
      .row.align-items-center.mb-4
        .col-lg-9.mb-4.mb-lg-0(data-aos="fade-left")
          .p-5.bg-c6
            p.mb-0 Una herramienta de revisión automática analiza EJ-047 y emite un resultado: expediente completo. El despacho, sin embargo, identifica cinco situaciones que ese resultado no explica: un anexo almacenado que no tiene correspondencia en el índice, dos versiones de una actuación sin historial concluyente, una firma que solo es una imagen gráfica, y controles de acceso y de preservación que nadie ha acreditado. La pregunta no es si la herramienta está equivocada, sino qué evidencia habría que reunir para saberlo.
        .col-lg-3(data-aos="fade-right")
          figure
            img(src="@/assets/curso/temas/t2/img2.png", alt="", style="max-width: 450px").m-auto
      p.mb-4(data-aos="fade-left") La siguiente tabla relaciona cada situación con la condición en juego y la evidencia que se necesita para resolverla.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 3.] Lo que el resultado completo no explica
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th Situación
              th Condición en juego
              th Evidencia que se necesita
          tbody
            tr.bg-c2
              td Completo frente a un anexo fuera del índice
              td Unidad e integridad
              td Cotejo entre piezas almacenadas, índice y referencias cruzadas
            tr
              td Dos versiones sin historial concluyente
              td Autenticidad y trazabilidad
              td Metadatos de incorporación, usuario, fecha y registro de versiones
            tr.bg-c2
              td Firma solo gráfica
              td Autenticidad e integridad
              td Evidencia del método y del resultado de la verificación
            tr
              td Controles de acceso sin acreditar
              td Disponibilidad y reserva
              td Lista de roles y permisos; registro de accesos
            tr.bg-c2
              td Preservación sin acreditar
              td Disponibilidad a largo plazo
              td Respaldo, formato, pruebas de recuperación
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Reflexione]
                p.mb-0 Si una herramienta dice completo y el índice no incluye un anexo almacenado, ¿cuál de las dos fuentes debe ceder? ¿O ninguna, hasta que se compruebe?
      p.mb-5(data-aos="fade-left") Para resolver cada situación se aplican, en orden, cuatro criterios: la correspondencia entre piezas e índice, los metadatos y el historial, la firma y la integridad, y la preservación y el acceso junto con la revisión de las alertas automatizadas.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tres errores al interpretar un resultado automatizado
      p.mb-4 Al leer un resultado automatizado se cometen con frecuencia tres errores de interpretación, que se describen a continuación con su corrección:
      .row.justify-content-center(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img4.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                .row
                  .col-12.bg-c17
                    p.text-center #[b Confundir ausencia de alertas con ausencia de problemas]
                p.mb-0 #[b Cómo se manifiesta.] La herramienta no marcó nada, entonces está bien.
                p.mb-0 #[b Corrección.] Verificar qué revisó y qué no pudo revisar.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img5.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                .row
                  .col-12.bg-c17
                    p.text-center #[b Confundir coincidencia con autenticidad]
                p.mb-0 #[b Cómo se manifiesta.] Las huellas coinciden, entonces es original.
                p.mb-0 #[b Corrección.] Preguntar si ambas copias parten del mismo origen.
        .col-10.col-md-6.col-lg-4.mb-0.mb-lg-0
          figure
            img(src="@/assets/curso/temas/t2/img6.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                .row
                  .col-12.bg-c17
                    p.text-center #[b Confundir etiqueta con evidencia]
                p.mb-0 #[b Cómo se manifiesta.] El sistema dice completo.
                p.mb-0 #[b Corrección.] Pedir el cotejo que sustenta la etiqueta.
      Separador
      #t_2_2
      .titulo-segundo.color-acento-botones
        h2 2.2 Documentos y expediente electrónico
      p.mb-4(data-aos="fade-left") #[b Situación de apertura.] El anexo de pruebas de EJ-047 aparece en la carpeta electrónica pero no en el índice. Antes de decidir qué hacer, hay que saber qué es un expediente electrónico y cuál es la función del índice.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Documento electrónico, digitalizado y expediente electrónico
      p.mb-4 Conviene distinguir tres conceptos que suelen confundirse en la revisión de un expediente, como se explica a continuación:
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img7.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p #[b Documento electrónico de archivo]
                p.mb-0 Es el que se produce, recibe o conserva en formato electrónico y cumple una función de documento de archivo. 
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img8.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p #[b Documento digitalizado]
                p.mb-0 Es la imagen electrónica de un documento que nació en papel. La digitalización genera una reproducción. 
        .col-10.col-md-6.col-lg-4.mb-0.mb-lg-0
          figure
            img(src="@/assets/curso/temas/t2/img9.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p #[b Expediente electrónico]
                p.mb-0 Es el conjunto de documentos electrónicos que corresponden a un mismo trámite, organizados y relacionados entre sí.
      .row.bg-c4.mb-4
        .col-12
          .px-5
            .row.align-items-center.mb-2
              .col-lg-8(data-aos="fade-left")
                .row.mb-4
                  .col-lg-auto.px-0.d-none.d-lg-block
                    figure
                      img(src="@/assets/curso/temas/t2/img11.png", alt="", style="max-width: 450px").m-auto
                  .col.bg-c8
                    .p-5
                      p.mb-0 El artículo 19 de la Ley 594 de 2000 reconoce a las reproducciones el valor del original cuando se garantizan su autenticidad, integridad e inalterabilidad.
                p.mb-0 El Acuerdo 001 de 2024 regula el expediente electrónico en los numerales 4.3.2.1 a 4.3.2.4, que establecen que se conforma según el cuadro de clasificación y la tabla de retención, dentro del sistema de gestión de documentos electrónicos de archivo (SGDEA), e incluye un índice electrónico, la firma de ese índice y los metadatos que describen el expediente y sus piezas. El Protocolo de la Rama Judicial adapta estas reglas al trámite judicial, pues describe la producción y la digitalización de documentos (con requisitos de resolución y formato) y la conformación del expediente, que se identifica con la radicación del proceso.
              .col-lg-4(data-aos="fade-right")
                figure
                  img(src="@/assets/curso/temas/t2/img10.png", alt="", style="max-width: 380px").m-auto
            .row.mb-5
              .col-12(data-aos="fade-right")
                .p-4.bg-c14
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p.text-white #[b Tener en cuenta]
                      p.text-white.mb-0 Los detalles del Protocolo (resolución de digitalización, formatos, nomenclatura, formato del índice) pueden cambiar entre versiones. Antes de exigirlos en una revisión, se confirma la versión vigente publicada por el Centro de Documentación Judicial.
            .titulo-tercer-nivel.mb-4(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Índice electrónico, incorporación y referencias cruzadas
            p(data-aos="fade-left") El índice electrónico es la relación ordenada de las piezas que integran el expediente, con los datos que permiten localizarlas. Cumple dos funciones: fija el contenido del expediente en un momento determinado, y permite verificar que nada se agregó ni se retiró sin dejar rastro. Por eso se firma al cerrar el expediente.
            p.mb-4(data-aos="fade-left") La #[b incorporación] es el acto de agregar una pieza al expediente; cada incorporación debe quedar registrada y reflejarse en el índice. Las #[b referencias cruzadas] vinculan una pieza con otra relacionada que está en otro lugar (por ejemplo, un documento en papel con su anexo electrónico).
      .row.bg-c10.mb-5
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Índice]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué prueba.] Qué piezas se declararon como parte del expediente.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué no prueba.] Que no haya otras almacenadas.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img13.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Carpeta electrónica]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué prueba.] Qué archivos existen hoy.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué no prueba.] Que estén autorizados.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img14.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Referencia cruzada]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué prueba.] Que dos piezas se relacionan.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué no prueba.] Que ambas sean auténticas.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img15.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Resultado de herramienta]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué prueba.] Qué detectó el algoritmo.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué no prueba.] Qué es cierto en el expediente.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img16.png", alt="", style="max-width: 450px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Procedimiento de correspondencia
      .row.bg-c4.mb-4
        .col-12
          .px-5
            p.mb-4(data-aos="fade-left") La correspondencia entre las piezas almacenadas y el índice se comprueba en seis pasos, que se aplican sin corregir nada antes de registrar:
            .row.justify-content-center.align-items-center
              .col-lg-10
                PasosA.color-acento-contenido(tipo="n")
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Conservar
                      p.mb-0 Se conserva una copia del índice y de la lista de archivos tal como se encontraron.
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t2/img17.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t2/img18.png', alt='')
                    .col-md
                      h5.txt-p1 Listar
                      p.txt-p1.mb-0 Se listan los archivos de la carpeta con su nombre, tamaño y fecha de modificación.
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Emparejar
                      p.mb-0 Se empareja cada archivo con una fila del índice, y cada fila con un archivo.
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t2/img19.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t2/img20.png', alt='')
                    .col-md
                      h5.txt-p1 Anotar
                      p.txt-p1.mb-0 Se anotan los no emparejados, en un sentido y en otro, sin corregir.
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Buscar la explicación
                      p.mb-0 Se busca la explicación en los registros, que puede ser una incorporación posterior, un error de índice o una pieza ajena.
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t2/img21.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t2/img22.png', alt='')
                    .col-md
                      h5.txt-p1 Registrar
                      p.txt-p1.mb-0 Se registra el resultado con la fórmula el índice indica X; la carpeta contiene Y; fuente Z.
      p.mb-4(data-aos="fade-right") #[b Razonamiento modelado.] El anexo de pruebas no emparejado admite tres explicaciones: fue incorporado después del último índice firmado; el índice se elaboró sin incluirlo; o pertenece a otro trámite. Cada una exige una evidencia distinta (historial de carga, fecha del índice, radicación del documento). El especialista no escoge, sino que pide la evidencia.
      .row.justify-content-center.mb-5
        .col-lg-8(data-aos="fade-right")
          .row
            .col-12(data-aos="fade-right")
              .p-4.bg-c15
                .row.align-items-center
                  .col-md-auto.mb-3.mb-md-0
                    figure
                      img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                  .col
                    p #[b Error frecuente]
                    p.mb-0 #[b Error:] aceptar completo porque el sistema no emite advertencias.
                    p.mb-0 #[b Consecuencia:] una pieza no indexada queda fuera de cualquier control.
                    p.mb-0 #[b Detección:] emparejar archivos e índice en las dos direcciones.
                    p.mb-0 #[b Prevención:] exigir el cotejo como paso previo a cualquier certificación de completitud.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Control de actuaciones
      .row.mb-4
        .col-lg-auto.px-0.d-none.d-lg-block
          figure
            img(src="@/assets/curso/temas/t2/img23.png", alt="", style="max-width: 450px").m-auto
        .col.bg-c8
          .p-5
            p.mb-0 El #[b control de actuaciones] es el registro cronológico de lo que ocurre en el trámite: radicaciones, notificaciones, providencias y traslados. Sirve para verificar que cada actuación tenga su documento y que cada documento corresponda a una actuación. En EJ-047, la providencia del 18/04/2024 aparece como pieza pero no como actuación registrada; la discrepancia se anota y se solicita el registro.
      p.mb-4(data-aos="fade-left") La siguiente tabla presenta el contraste entre el control de actuaciones y las piezas de EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 4.] Control de actuaciones de EJ-047
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Fecha
              th Actuación registrada
              th Pieza en el expediente
              th Resultado del contraste
          tbody
            tr.bg-c2
              td 12/03/2024
              td Memorial de actuación
              td Piezas 02 y 03
              td Dos versiones: pendiente
            tr
              td 18/04/2024
              td Sin registro
              td Pieza 04
              td Documento sin actuación
            tr.bg-c2
              td Sin fecha
              td Incorporación de pruebas
              td Pieza 05 (fuera del índice)
              td Actuación sin pieza indexada
      p.mb-4 La siguiente figura representa los componentes que se contrastan en un expediente electrónico.
      .row.mb-5
        .col-12
          .titulo-sexto.color-acento-botones(data-aos="fade-left")
            p.mb-0 #[b Figura 2.] Componentes que se contrastan en un expediente electrónico
          .row.mb-2
            .col-12
              .p-4.bg-c16
                figure
                  img(src="@/assets/curso/temas/t2/img4.svg", alt="Esquema de los seis componentes que se contrastan en el expediente electrónico. A la izquierda aparecen los archivos almacenados, el índice electrónico firmado y los metadatos de cada pieza. A la derecha se agrupan el historial de versiones y la pista de auditoría, las referencias cruzadas y el control de actuaciones.", style="max-width: 1600px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Expedientes híbridos y digitalización
      p(data-aos="fade-left") Un expediente #[b híbrido] combina piezas en papel y piezas electrónicas del mismo trámite. En ellos, la unidad se sostiene con el índice y las referencias cruzadas, de modo que la pieza en papel debe poder localizarse desde el índice electrónico y viceversa. La digitalización de un documento en papel produce una imagen que, según el Protocolo de la Rama Judicial en la versión consultada, se genera con una resolución mínima de 300 puntos por pulgada y en formato PDF o PDF/A; la guía del AGN para transferencias secundarias menciona un rango de 300 a 600 puntos por pulgada. Los parámetros exactos se confirman en el documento vigente.
      p.mb-4(data-aos="fade-left") La digitalización en expedientes híbridos presenta riesgos que se controlan de la siguiente manera:
      .row.justify-content-center(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img24.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p #[b Imagen escaneada sin el original disponible]
                p.mb-0 #[b Riesgo.] No se puede cotejar la imagen con el papel.
                p.mb-0 #[b Control.] Registrar la ubicación del original y la referencia cruzada.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img25.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p #[b Páginas faltantes o ilegibles en la imagen]
                p.mb-0 #[b Riesgo.] Pérdida de integridad en la reproducción.
                p.mb-0 #[b Control.] Comparar número de páginas con el de folios.
        .col-10.col-md-6.col-lg-4.mb-0.mb-lg-0
          figure
            img(src="@/assets/curso/temas/t2/img26.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p #[b Imagen sin metadatos de quién digitalizó]
                p.mb-0 #[b Riesgo.] Procedencia de la reproducción no acreditada.
                p.mb-0 #[b Control.] Registrar responsable, fecha y equipo.
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Reflexione]
                p.text-white.mb-0 Una imagen digitalizada llega al expediente sin que nadie registre quién la produjo. ¿Qué parte de su valor como reproducción del original se pierde?
      .row.bg-c4
        .col-12
          .px-5
            .titulo-tercer-nivel.mb-4(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Fallas frecuentes de conformación
            p(data-aos="fade-left") La mayoría de las inconsistencias de un expediente electrónico proviene de pocas causas repetidas. Conocerlas permite orientar la revisión hacia los lugares donde es más probable encontrarlas y redactar los hallazgos con precisión.
            p.mb-4(data-aos="fade-left") Las fallas más frecuentes, cómo se reconocen y qué condición comprometen se describen a continuación:
            .row.align-items-center.mb-2
              .col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
                figure
                  img(src="@/assets/curso/temas/t2/img27.png", alt="", style="max-width: 380px").m-auto
              .col-lg-8(data-aos="fade-left")
                AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
                  .row(titulo="Incorporación sin actualizar el índice")
                    .col-12
                      p.mb-0 #[b Cómo se reconoce.] Archivos en la carpeta que no figuran en el índice.
                      p.mb-0 #[b Condición comprometida.] Unidad.
                  .row(titulo="Reemplazo de un archivo por otro con el mismo nombre")
                    .col-12
                      p.mb-0 #[b Cómo se reconoce.] Misma fila del índice, contenido o tamaño distinto.
                      p.mb-0 #[b Condición comprometida.] Integridad y autenticidad.
                  .row(titulo="Archivos con nombres que no siguen el patrón")
                    .col-12
                      p.mb-0 #[b Cómo se reconoce.] Nombres con copia, final o sin fecha.
                      p.mb-0 #[b Condición comprometida.] Trazabilidad.
                  .row(titulo="Piezas guardadas en repositorios personales")
                    .col-12
                      p.mb-0 #[b Cómo se reconoce.] Documento citado en el trámite que no está en el expediente.
                      p.mb-0 #[b Condición comprometida.] Disponibilidad.
                  .row(titulo="Índice no firmado o firmado antes de cambios")
                    .col-12
                      p.mb-0 #[b Cómo se reconoce.] Fecha del índice anterior a la última carga.
                      p.mb-0 #[b Condición comprometida.] Integridad.
            p.mb-0(data-aos="fade-left") #[b Práctica y transferencia.] El aprendiz empareja las seis piezas con el índice de EJ-047 y registra las diferencias. Luego transfiere el procedimiento a un expediente híbrido en el que el índice solo lista las piezas electrónicas: ¿qué referencia cruzada permitiría recuperar la unidad del expediente?
      Separador
      #t_2_3
      .titulo-segundo.color-acento-botones
        h2 2.3 SGDEA, metadatos y trazabilidad
      p.mb-5(data-aos="fade-left") #[b Situación de apertura.] Las versiones A y B del memorial tienen el mismo nombre base y la misma fecha en el índice. El despacho pregunta quién cargó la segunda y cuándo. Para responder se necesita entender qué registra un SGDEA y qué no.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Qué es un SGDEA y qué registra
      p.mb-4(data-aos="fade-left") A continuación, se presenta un pódcast sobre el sistema de gestión de documentos electrónicos de archivo (SGDEA), sus pistas de auditoría y su papel en la trazabilidad del expediente.
      .row.align-items-center.mb-5
        .col-lg-8.mb-4.mb-lg-0
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-2.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t2/img7.svg", alt="", style="max-width: 230px").m-auto
              .col
                h3.txt-c1 Pódcast
                TarjetaAudio.color-primario.mb-4(
                  texto="El SGDEA: la memoria que permite reconstruir quién hizo qué."
                  :audio="audioEj"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-lg-4
          figure
            img(src="@/assets/curso/temas/t2/img28.png", alt="", style="max-width: 380px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Metadatos y historial de versiones
      p(data-aos="fade-left") Los #[b metadatos] son los datos que describen un documento y su contexto: productor, fecha, tipo, serie, formato, versión, usuario que lo incorporó. El historial de versiones es el registro de las modificaciones de un documento, con la persona y el momento de cada una. Ninguno de los dos es prueba absoluta, pero son la mejor evidencia disponible sobre cómo llegó un documento al expediente. Un historial que registra versión 1 cargada por el usuario X el día D; versión 2 cargada por el usuario Y el día E responde la pregunta de apertura; un historial vacío o editable la deja abierta.
      p.mb-4(data-aos="fade-left") Los metadatos que sustentan una incorporación responden a una pregunta concreta, y su ausencia genera un riesgo, como se presenta a continuación:
      .row.bg-c10.mb-5
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Usuario de incorporación]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta que responde.] ¿Quién la cargó?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Riesgo si falta o es inconsistente.] Procedencia no acreditada.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img29.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Fecha y hora de carga]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta que responde.] ¿Cuándo entró al expediente?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Riesgo si falta o es inconsistente.] No se puede ordenar la actuación.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img30.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Versión]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta que responde.] ¿Cuál es la sucesión de cambios?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Riesgo si falta o es inconsistente.] No se distingue original de copia.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img31.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Tipo documental y serie]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta que responde.] ¿Con qué función se clasificó?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Riesgo si falta o es inconsistente.] Clasificación sin respaldo.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img32.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Formato y tamaño]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta que responde.] ¿Qué es el archivo?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Riesgo si falta o es inconsistente.] Dificultad para verificar integridad.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img33.png", alt="", style="max-width: 450px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Solicitar constancias y controlar permisos
      p.mb-4(data-aos="fade-left") Para sustentar una incorporación, un cambio de versión o un acceso se solicita al administrador del sistema una constancia con tres datos: el responsable, el evento y el momento. La solicitud se redacta de modo que no induzca la respuesta (indique qué usuario cargó el archivo X, en qué fecha y desde qué rol) y se conserva junto con la respuesta. También se revisan los permisos: qué roles pueden cargar, modificar o eliminar piezas. Si cualquier usuario del despacho puede reemplazar un archivo sin dejar versión, el historial pierde valor.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Importante]
                p.text-white.mb-0 Si el historial no es concluyente, no se completa con suposiciones. Se registra que no es concluyente y se enumera qué evidencia adicional lo sería (registro de auditoría del sistema, constancia del administrador, copia de seguridad previa).
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Error frecuente]
                p.mb-0 #[b Error:] deducir la secuencia de versiones por el nombre del archivo o por la fecha de modificación.
                p.mb-0 #[b Consecuencia:] se acredita como original una copia.
                p.mb-0 #[b Detección:] comparar con el historial del sistema.
                p.mb-0 #[b Prevención:] usar siempre metadatos generados por el sistema y contrastarlos entre sí.
      p.mb-5(data-aos="fade-left") #[b Razonamiento modelado.] Hay dos archivos y una sola actuación registrada. Un especialista descarta responder cuál es la buena y formula dos preguntas verificables: ¿qué usuario y fecha constan para cada carga?, ¿existe copia de seguridad anterior a la segunda carga? Con esas respuestas puede pasar de un indicio a un hallazgo.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Leer una pista de auditoría
      p.mb-4(data-aos="fade-left") La pista de auditoría es la fuente más directa para reconstruir los eventos sobre un documento. Se lee de forma cronológica, evento por evento, y se contrasta con el índice y con las actuaciones registradas. A continuación se presenta un extracto ficticio para practicar la lectura.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 5.] Extracto ficticio de una pista de auditoría de EJ-047
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Datos inventados con fines formativos; no corresponden a ninguna TRD real.
          thead
            tr
              th Fecha y hora
              th Usuario
              th Evento
              th Objeto
              th Situación
          tbody
            tr.bg-c2
              td 12/03/2024 10:14
              td U-03
              td Carga
              td Memorial (versión A)
              td Coincide con el índice
            tr
              td 12/03/2024 16:50
              td U-03
              td Modificación de metadatos
              td Memorial (versión A)
              td Cambio de descripción
            tr.bg-c2
              td 14/03/2024 09:02
              td U-11
              td Carga
              td Memorial (versión B)
              td Sin actuación registrada
            tr
              td 18/04/2024 08:30
              td U-07
              td Carga
              td Providencia
              td Sin registro de recepción asociado
      p.mb-4(data-aos="fade-left") #[b Lectura.] El extracto permite afirmar que la versión B se cargó dos días después que la A y desde otro usuario. No permite afirmar que la B sustituya a la A, ni que la B sea la presentada, ni que el usuario U-11 estuviera autorizado, porque esos datos dependen de la actuación registrada, de la constancia de recibido y de la lista de permisos. El especialista afirma solo lo que el extracto establece y enumera lo que falta.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Tener en cuenta]
                p.mb-0 Los identificadores de usuario de una pista de auditoría se cruzan con la lista de roles. Un usuario sin rol de carga que aparece cargando es, en sí mismo, un hallazgo sobre los controles de acceso.
      p.mb-0(data-aos="fade-left") #[b Práctica y transferencia.] El aprendiz redacta la solicitud de constancia para las versiones A y B y define qué respuestas permitirían elevar el indicio a hallazgo. Transfiere el método a un documento cuyo nombre fue cambiado. ¿Qué registro conserva el nombre anterior?
      Separador
      #t_2_4
      .titulo-segundo.color-acento-botones
        h2 2.4 Mensajes de datos, firma e integridad
      p.mb-5(data-aos="fade-left") #[b Situación de apertura.] La providencia del 18/04/2024 tiene al pie una imagen con un nombre manuscrito. La herramienta automatizada reporta firma válida, sin decir cómo lo comprobó. Por eso, es necesario distinguir la apariencia de una firma de su comprobación técnica.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Imagen de firma, firma electrónica y firma digital
      p(data-aos="fade-left") La Ley 527 de 1999 regula la firma en su artículo 7. Según este, cuando una norma exige la firma de una persona, el requisito se cumple en un mensaje de datos si se usa un método que permita identificar a quien firma, que indique que aprueba el contenido y que sea confiable y apropiado para el fin del mensaje. El Decreto 2364 de 2012 reglamentó ese artículo y definió la #[b firma electrónica] como los métodos, tales como códigos, contraseñas, datos biométricos o claves criptográficas privadas, que permiten identificar a una persona en relación con un mensaje de datos. La #[b firma digital], definida en el literal c del artículo 2 de la ley, es un valor numérico que se adhiere al mensaje y que, mediante un procedimiento matemático vinculado a la clave del firmante, permite determinar que se obtuvo con esa clave y que el mensaje no fue modificado después. El decreto la considera una especie de firma electrónica.
      p.mb-4 Los tipos de firma se diferencian por lo que son, lo que permiten comprobar y la forma de hacerlo:
      .row.bg-c10.mb-4
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Imagen de firma]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué es.] Representación gráfica de una rúbrica insertada en el documento.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué permite comprobar.] Nada por sí sola: cualquiera puede copiarla.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cómo se comprueba.] No es verificable; solo orienta.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img34.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Firma electrónica]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué es.] Método que identifica al firmante (código, contraseña, datos biométricos, clave).
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué permite comprobar.] Identificación del firmante según el método y el acuerdo.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cómo se comprueba.] Con el registro del sistema que emitió o aplicó la firma.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img35.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Firma digital]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué es.] Valor numérico ligado a la clave del firmante y al contenido.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué permite comprobar.] Origen y que el contenido no cambió después de firmar.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cómo se comprueba.] Con la verificación de la firma y del certificado, que arroja un resultado técnico.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img36.png", alt="", style="max-width: 450px").m-auto
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Importante]
                p.mb-0 Un documento con una firma gráfica no es, por ese solo hecho, un documento sin valor; y un documento con firma digital no es, por ese solo hecho, verdadero. La pregunta es qué se puede demostrar con la evidencia disponible y con qué método.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Exigir evidencia del método y del resultado
      p.mb-4 Cuando un informe dice que una firma o una integridad fueron verificadas, el especialista pide tres cosas:
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img37.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Método]
                p.text-center.mb-0 Qué se verificó y con qué procedimiento.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t2/img38.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Resultado]
                p.text-center.mb-0 Qué arrojó la verificación, con la fecha y el momento en que se hizo.
        .col-10.col-md-6.col-lg-4
          figure
            img(src="@/assets/curso/temas/t2/img39.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Responsable]
                p.text-center.mb-0 Quién realizó la verificación.
      p.mb-4(data-aos="fade-left") Un válido sin método no es una verificación, sino una opinión. La constancia de verificación mínima incluye el archivo verificado (con su huella digital), el procedimiento, el resultado y la persona o herramienta que lo emitió, como se detalla en la siguiente tabla.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 6.] Constancia mínima de verificación
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th(width="30%") Elemento de la constancia
              th Ejemplo para la providencia de EJ-047
          tbody
            tr.bg-c2
              td Archivo verificado
              td Providencia 18/04/2024, con huella digital SHA-256 registrada
            tr
              td Método
              td Verificación de la firma digital con el certificado y la fecha de firma; o consulta al sistema que aplicó la firma electrónica
            tr.bg-c2
              td Resultado
              td Firma válida, no válida o no verificable, con el motivo
            tr
              td Momento y responsable
              td Fecha y hora de la verificación; usuario o herramienta
            tr.bg-c2
              td Límites
              td Qué no se verificó (por ejemplo, el contenido de la providencia)
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Razonamiento modelado]
                p.mb-0 Para la providencia con imagen de firma, el especialista no escribe firma falsa ni firma válida. Escribe: La firma se presenta como imagen gráfica; el informe automatizado indica validez sin precisar el método; se solicita la constancia de verificación o el registro del sistema que aplicó la firma.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Límites de las inferencias automáticas
      p.mb-4(data-aos="fade-left") Una herramienta puede detectar que hay una imagen en el pie de una página y que el archivo no ha cambiado de tamaño desde una fecha, pero no puede, por sí sola, certificar autenticidad. Sus límites típicos son: confunde la presencia de una imagen con una firma; da por íntegro un archivo porque su huella coincide con otra copia que ya estaba alterada; o infiere el momento de creación de un archivo a partir de la fecha de modificación. La revisión crítica consiste en preguntar qué dato concreto sustenta cada inferencia.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Error frecuente]
                p.text-white.mb-0 #[b Error:] aceptar firma válida o integridad verificada sin método ni resultado.
                p.text-white.mb-0 #[b Consecuencia:] se acredita como firmado un documento que solo tiene apariencia de firma.
                p.text-white.mb-0 #[b Detección:] pedir la constancia de verificación.
                p.text-white.mb-0 #[b Prevención:] incluir en la instrucción a la herramienta la exigencia de describir el método.
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Reflexione]
                p.mb-0 Una huella digital coincide en dos copias de la providencia. ¿Qué demuestra eso y qué no demuestra sobre quién la produjo?
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Mensajes de datos y su valoración como evidencia
      p(data-aos="fade-left") Cuando una pieza del expediente es un mensaje de datos (un correo, una notificación electrónica, un archivo generado por el sistema), su valor como evidencia depende de los criterios del artículo 11 de la Ley 527 de 1999: la confiabilidad de la forma en que se generó, archivó o comunicó, la confiabilidad de la forma en que se conservó su integridad y la forma en que se identifica al iniciador. Cada criterio se traduce en una pregunta práctica.
      p.mb-4(data-aos="fade-left") Cada criterio legal se traduce en una pregunta práctica y en la evidencia que la responde:
      .row.bg-c10.mb-4
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Forma de generación, archivo o comunicación]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta práctica.] ¿Qué sistema lo generó y cómo se archivó?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Evidencia.] Registro del sistema; encabezados del mensaje.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img40.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Conservación de la integridad]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta práctica.] ¿Se conservó completo y sin cambios?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Evidencia.] Huella digital, historial, copias de respaldo.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img41.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Identificación del iniciador]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta práctica.] ¿Quién lo originó?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Evidencia.] Remitente, firma, registro de autenticación.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img42.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Otros factores pertinentes]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Pregunta práctica.] ¿Qué más afecta su confiabilidad?
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Evidencia.] Contexto del trámite, otras piezas coincidentes.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t2/img43.png", alt="", style="max-width: 450px").m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img44.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Un mensaje impreso y archivado en papel pierde buena parte de esos datos: el encabezado técnico, los adjuntos y los registros del servidor. Por eso, cuando un documento de archivo nació como mensaje de datos, su respaldo es el mensaje original con su trazabilidad y no solo su copia impresa. El artículo 12 de la ley refuerza esa idea al exigir conservar la información que permita determinar origen, destino, fecha y hora.
          br
          br
          | #[b Práctica y transferencia.] El aprendiz completa la constancia mínima para tres documentos de EJ-047 (uno con imagen de firma, uno con firma digital verificable y uno sin firma) y decide qué se afirma de cada uno. Transfiere el criterio a un correo institucional que comunica una decisión. ¿Qué registros del mensaje de datos aportan evidencia?
      Separador
      #t_2_5
      .titulo-segundo.color-acento-botones
        h2 2.5 Preservación, acceso y análisis asistido
      .row.bg-c4.mb-4
        .col-12
          .px-5
            p.mb-5(data-aos="fade-left") #[b Situación de apertura.] Los controles de acceso y la preservación de EJ-047 no están acreditados. Nadie sabe si existe copia de respaldo, en qué formato están los archivos ni qué roles pueden consultar los anexos reservados. La herramienta automatizada no emitió ninguna alerta al respecto, lo que no significa que no haya riesgo.
            .titulo-tercer-nivel.mb-4(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Preservación digital a largo plazo
            p(data-aos="fade-left") El AGN define la preservación digital como el conjunto de políticas, estrategias, procesos y procedimientos que aseguran la permanencia, integridad y accesibilidad de los documentos electrónicos durante todo su ciclo de vida. Sus riesgos principales son la obsolescencia de equipos, programas y formatos, la fragilidad de los medios de almacenamiento, la dependencia de software propietario, la pérdida de metadatos y de contexto, y los desastres, ataques y errores. El Acuerdo 001 de 2024 prevé un plan de preservación digital (numeral 4.3.2.6).
            p.mb-4(data-aos="fade-left") Las estrategias de preservación y el control que debe acreditarse en cada una se describen a continuación:
            .row.align-items-center.mb-2
              .col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
                figure
                  img(src="@/assets/curso/temas/t2/img45.png", alt="", style="max-width: 380px").m-auto
              .col-lg-8(data-aos="fade-left")
                AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
                  .row(titulo="Copias de respaldo")
                    .col-12
                      p.mb-0 #[b En qué consiste.] Copias en lugar geográfico distinto y, de preferencia, en dos tipos de medio.
                      p.mb-0 #[b Control que debe acreditarse.] Evidencia de la última copia y de una prueba de recuperación.
                  .row(titulo="Renovación de medios")
                    .col-12
                      p.mb-0 #[b En qué consiste.] Pasar la información a un medio nuevo sin alterar su contenido.
                      p.mb-0 #[b Control que debe acreditarse.] Registro de la renovación y verificación de integridad.
                  .row(titulo="Migración")
                    .col-12
                      p.mb-0 #[b En qué consiste.] Trasladar documentos a otro sistema, formato o versión.
                      p.mb-0 #[b Control que debe acreditarse.] Documentación, controles de calidad y comparación antes y después.
                  .row(titulo="Normalización de formatos")
                    .col-12
                      p.mb-0 #[b En qué consiste.] Usar formatos estandarizados o abiertos.
                      p.mb-0 #[b Control que debe acreditarse.] Lista de formatos en uso y su estado.
                  .row(titulo="Verificación de integridad")
                    .col-12
                      p.mb-0 #[b En qué consiste.] Comparar huellas digitales antes y después de cada procedimiento.
                      p.mb-0 #[b Control que debe acreditarse.] Valores registrados y fecha de comparación.
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Tener en cuenta]
                p.mb-0 El documento de fundamentos del AGN no fija una frecuencia concreta para las copias de respaldo ni para las verificaciones. La periodicidad se establece en la política de la entidad y se verifica contra su cumplimiento.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Acceso, restricciones y reserva
      p.mb-5(data-aos="fade-left") El acceso a un expediente se controla por roles y permisos. El SGDEA debe permitir definir quién consulta, quién modifica y quién elimina, y debe registrar los intentos de acceso. Hay documentos con reserva o con datos personales. La protección de datos personales (Ley 1581 de 2012) y el acceso a la información pública y sus excepciones (Ley 1712 de 2014) imponen límites a la consulta y a la entrega de copias. Verificar el acceso significa comprobar que los permisos existentes se corresponden con esas restricciones y que los accesos quedan registrados.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Registrar como riesgo lo que no está acreditado
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img46.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Cuando una verificación no puede completarse, el resultado no es sin novedad sino no acreditado.
          br
          br
          | El registro de riesgos reúne cada control sin evidencia, su consecuencia posible y la prueba que lo resolvería.
      p.mb-4(data-aos="fade-left") La siguiente tabla presenta el registro de riesgos de EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 7.] Registro de riesgos de EJ-047
      .tabla-a.color-primario.mb-5(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Control
              th Estado
              th Riesgo
              th Evidencia que lo resolvería
              th Prioridad
          tbody
            tr.bg-c2
              td Respaldo
              td No acreditado
              td Pérdida del expediente ante falla
              td Constancia de la última copia y prueba de recuperación
              td Alta
            tr
              td Roles y permisos
              td No acreditado
              td Modificación o consulta indebidas
              td Lista de roles y registro de accesos
              td Alta
            tr.bg-c2
              td Formato de los archivos
              td Parcial
              td Dificultad de lectura futura
              td Inventario de formatos
              td Media
            tr
              td Reserva del anexo
              td No acreditado
              td Divulgación indebida
              td Marca de reserva y permisos asociados
              td Alta
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Revisión crítica de las alertas producidas por IA
      .row.bg-c4.mb-4
        .col-12
          .px-5
            .row.align-items-center.mb-4
              .col-lg-6.mb-4.mb-lg-0
                figure
                  img(src="@/assets/curso/temas/t2/img47.png", alt="", style="max-width: 560px").m-auto
              .col-lg-6
                p.mb-0 Una alerta automatizada es una señal para mirar, no una conclusión. La revisión se hace contrastando cada alerta con el registro original. Por ejemplo, si la herramienta indica archivo duplicado por similitud, se abren ambos archivos y se comparan sus huellas y su historial. La similitud de contenido no autoriza una depuración, porque dos archivos parecidos pueden ser dos versiones presentadas en momentos distintos, y borrar una destruye evidencia. Del mismo modo, la ausencia de alertas no acredita que no haya problemas.
            p.mb-4(data-aos="fade-left") La siguiente tabla contrasta las alertas de la herramienta con los registros originales y la decisión que corresponde.
            .titulo-sexto.color-acento-botones(data-aos="fade-left")
              p.mb-0 #[b Tabla 8.] Contraste de alertas con registros originales
            .tabla-a.color-primario.mb-4(data-aos="fade-right")
              table
                caption #[b Nota.] Caso ficticio con fines formativos.
                thead
                  tr
                    th Alerta de la herramienta
                    th Registro original que se contrasta
                    th Decisión
                tbody
                  tr.bg-c2
                    td Archivos duplicados por similitud (versiones A y B)
                    td Huellas, historial, índice
                    td No depurar; documentar la diferencia
                  tr
                    td Anexo sin metadatos completos
                    td Metadatos del sistema, constancia de carga
                    td Registrar hallazgo y solicitar constancia
                  tr.bg-c2
                    td Sin alertas de acceso
                    td Registro de accesos y permisos
                    td No concluir; solicitar el registro
            .row.mb-4
              .col-12(data-aos="fade-right")
                .p-4.bg-c14
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p.text-white #[b Error frecuente]
                      p.text-white.mb-0 #[b Error:] eliminar archivos redundantes porque la herramienta los marcó como similares.
                      p.text-white.mb-0 #[b Consecuencia:] pérdida de una versión que podía ser la presentada.
                      p.text-white.mb-0 #[b Detección:] comparar huellas y registros antes de actuar.
                      p.text-white.mb-0 #[b Prevención:] prohibir depuraciones fundadas solo en una alerta.
            .row
              .col-12(data-aos="fade-right")
                .p-4.bg-c15
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p #[b Para recordar]
                      p.mb-0 Alerta, registro, decisión: la alerta orienta, el registro comprueba, el servidor decide.
      p.mb-4(data-aos="fade-left") La siguiente figura resume el paso de la alerta automatizada a la decisión del servidor.
      .row.mb-5
        .col-12
          .titulo-sexto.color-acento-botones(data-aos="fade-left")
            p.mb-0 #[b Figura 3.] De la alerta a la decisión
          .row.mb-2
            .col-12
              .p-4.bg-c16
                figure
                  img(src="@/assets/curso/temas/t2/img8.svg", alt="Diagrama de flujo de la revisión de una alerta automatizada. El responsable consulta el historial, las huellas y los metadatos del registro original, contrasta la información con la alerta y documenta su decisión con el soporte correspondiente.", style="max-width: 1600px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Lista de verificación del expediente electrónico
      .row.align-items-center.mb-4
        .col-lg.mb-4.mb-lg-0
          .p-5.bg-c6
            p.mb-0 La revisión del expediente electrónico se cierra con una lista que resume el estado de cada control. La lista no sustituye el análisis, sino que lo condensa para quien debe decidir. Cada control se marca como acreditado, parcial o no acreditado, y en los dos últimos casos se señala la evidencia pendiente.
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t2/img48.png", alt="", style="max-width: 220px").m-auto
      p.mb-4(data-aos="fade-left") La siguiente tabla presenta la lista de verificación diligenciada para EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 9.] Lista de verificación del expediente electrónico
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Control
              th Estado en EJ-047
              th Evidencia pendiente
          tbody
            tr.bg-c2
              td Correspondencia entre piezas e índice
              td Parcial (anexo fuera del índice)
              td Historial de incorporación del anexo
            tr
              td Metadatos completos y coherentes
              td Parcial
              td Constancias de responsable y evento
            tr.bg-c2
              td Historial de versiones concluyente
              td No acreditado
              td Registro de auditoría de las cargas
            tr
              td Firma verificada con método y resultado
              td No acreditado
              td Constancia de verificación
            tr.bg-c2
              td Integridad de los archivos
              td Parcial
              td Huellas registradas en dos momentos
            tr
              td Controles de acceso
              td No acreditado
              td Lista de roles y registro de accesos
            tr.bg-c2
              td Respaldo y recuperación
              td No acreditado
              td Constancia de la última copia y prueba
            tr
              td Formatos de conservación
              td Parcial
              td Inventario de formatos
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Importante]
                p.mb-0 Un control no acreditado no es un control fallido. Es un control sin evidencia. La diferencia importa: lo primero puede resolverse pidiendo un registro; lo segundo exige una acción correctiva.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Ejemplo integrador: del resultado completo a las decisiones de control
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img49.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Con los criterios anteriores, la situación inicial de la contextualización puede resolverse. El resultado expediente completo no se acepta ni se rechaza, sino que se descompone en afirmaciones verificables y cada una recibe una decisión de control.
      p.mb-4(data-aos="fade-left") La siguiente tabla descompone el resultado completo en afirmaciones verificables.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 10.] Descomposición del resultado completo
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Afirmación implícita en completo
              th Verificación
              th Resultado
              th Decisión de control
          tbody
            tr.bg-c2
              td Todas las piezas están en el índice
              td Cotejo en dos sentidos
              td El anexo de pruebas no figura
              td Registrar hallazgo; solicitar historial de incorporación
            tr
              td Cada pieza tiene un origen claro
              td Metadatos y pista de auditoría
              td La versión B carece de actuación asociada
              td Solicitar constancia; conservar ambas versiones
            tr.bg-c2
              td Los documentos están firmados
              td Constancia de verificación
              td Firma gráfica sin método
              td Solicitar la constancia; no afirmar autenticidad
            tr
              td El expediente está protegido
              td Roles, accesos, respaldo
              td Sin evidencia
              td Registrar como riesgo alto y solicitar los registros
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img50.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 El resultado de este análisis no es que la herramienta se equivocó, sino que su etiqueta resumía afirmaciones que nadie había comprobado. Esa es la lección práctica de este tema, ya que una etiqueta general se convierte en una lista de preguntas con fuente.
          br
          br
          | #[b Práctica y transferencia.] El aprendiz diligencia el registro de riesgos de EJ-047 y responde, para cada alerta de la herramienta, qué registro contrastaría. Cierra con una decisión integradora sobre el expediente electrónico: qué se puede afirmar, qué queda pendiente y qué se solicita. Transfiere el análisis a un expediente cuyo formato de archivo dejó de ser compatible con el visor. ¿Qué estrategia de preservación corresponde y qué se verifica después?

</template>

<script>
import audioEj from '@/assets/curso/temas/t2/audio1.mp3'
export default {
  name: 'Tema2',
  data: () => ({
    audioEj,
    mostrarIndicadorTarjetaAudio: true,
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
