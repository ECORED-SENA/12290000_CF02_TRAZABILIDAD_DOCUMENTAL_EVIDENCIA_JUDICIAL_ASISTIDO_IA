<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Verificación para transferencia y cierre documental
      .row
        .col-12.bg-c12.shadow-lg
          .row.align-items-center
            .col-lg-8(data-aos="fade-left")
              .p-4
                .row.align-items-center
                  .col-md-auto.mb-3.mb-md-0
                    figure
                      img(src="@/assets/curso/temas/t3/img1.svg", alt="", style="max-width: 60px").m-auto
                  .col
                    p.mb-0 Este capítulo aborda la verificación de EJ-047 para su transferencia y cierre documental, desde el ciclo vital y la conciliación del inventario hasta la preparación de las unidades y la decisión de cierre.
            .col-lg-4(data-aos="fade-right")
              figure
                img(src="@/assets/curso/temas/t3/img2.svg", alt="", style="max-width: 330px").m-auto
      Separador
      #t_3_1
      .titulo-segundo.color-acento-botones
        h2 3.1 Contextualización: EJ-047 en la relación de transferencia
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 El despacho prepara la transferencia de EJ-047. Al conciliar el inventario con el sistema aparecen diferencias: el código de serie del inventario no coincide con el que figura en el SGDEA; la fecha final del expediente difiere entre ambas fuentes; un anexo sigue pendiente de regularización en el índice. Pese a ello, una recomendación automatizada califica la transferencia como lista.
      p.mb-4(data-aos="fade-left") La siguiente tabla reúne las diferencias encontradas en la relación de transferencia de EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 11.] Diferencias en la relación de transferencia de EJ-047
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Situación
              th Fuente A
              th Fuente B
              th Qué se debe resolver
          tbody
            tr.bg-c2
              td Código de serie
              td FUID: 900.10 (ficticio)
              td SGDEA: 900.20 (ficticio)
              td Cuál corresponde a la TRD aprobada y por qué difiere
            tr
              td Fecha final
              td FUID: 30/05/2024
              td SGDEA: 28/05/2024
              td Cuál es la fecha de cierre y qué evento la sustenta
            tr.bg-c2
              td Anexo de pruebas
              td No inventariado como unidad separada
              td Almacenado, pendiente en el índice
              td Regularizar con autorización y trazabilidad
            tr
              td Recomendación automatizada
              td Transferencia lista
              td Sin soporte citado
              td Contrastar con los controles anteriores
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Reflexione]
                p.mb-0 Si el inventario y el sistema difieren en dos datos, ¿cuál debe prevalecer? ¿Qué evidencia permitiría decidirlo sin escoger por comodidad?
      p.mb-0(data-aos="fade-left") Para tomar la decisión se recorren, en orden, el ciclo vital y las condiciones previas de una transferencia, la conciliación del inventario con el sistema, la preparación y preservación de las unidades y la verificación que concluye con un estado de cierre.
      Separador
      #t_3_2
      .titulo-segundo.color-acento-botones
        h2 3.2 Ciclo vital y transferencias
      p.mb-5(data-aos="fade-left") #[b Situación de apertura.] El despacho cree que EJ-047 ya cumplió y puede transferirse. Antes de decidir, hay que saber en qué fase del ciclo vital está, qué tipo de transferencia correspondería y qué dice el instrumento aplicable.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Fases del archivo y tipos de transferencia
      p.mb-4 #[b La Ley 594 de 2000] reconoce tres tipos de archivo según el ciclo vital (artículo 23), que se describen a continuación:
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img2.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Archivo de gestión]
                p.text-center.mb-0 Reúne la documentación de uso continuo en las oficinas productoras.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img3.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Archivo central]
                p.text-center.mb-0 Recibe los documentos transferidos desde la gestión, cuya consulta es menos frecuente.
        .col-10.col-md-6.col-lg-4
          figure
            img(src="@/assets/curso/temas/t3/img4.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Archivo histórico]
                p.text-center.mb-0 Recibe desde el central los documentos de conservación permanente.
      p(data-aos="fade-left") #[b El artículo 22] de la misma ley enumera los procesos de la gestión documental, que son la producción o recepción, la distribución, la consulta, la organización, la recuperación y la disposición final.
      p.mb-4(data-aos="fade-left") Las transferencias y la disposición final se diferencian por lo que ocurre, quién recibe y la condición central de cada una:
      .row.bg-c10.mb-4
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Transferencia primaria]
                    p.mb-0 #[b Qué ocurre.] Pasa del archivo de gestión al archivo central.
                    p.mb-0 #[b Quién recibe.] El archivo central de la entidad.
                    p.mb-0 #[b Condición central.] Cumplió el tiempo de retención en gestión y el trámite terminó.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img5.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Transferencia secundaria]
                    p.mb-0 #[b Qué ocurre.] Pasa del archivo central al histórico.
                    p.mb-0 #[b Quién recibe.] Archivo histórico (cambia el custodio).
                    p.mb-0 #[b Condición central.] Cumplió la retención en central y la disposición es conservación total o selección.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img6.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Disposición final]
                    p.mb-0 #[b Qué ocurre.] Decisión al agotarse la retención.
                    p.mb-0 #[b Quién recibe.] No aplica.
                    p.mb-0 #[b Condición central.] Conservar, seleccionar o eliminar, según la TRD o la TVD.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img7.png", alt="", style="max-width: 450px").m-auto
      p.mb-5(data-aos="fade-left") #[b El Acuerdo 001 de 2024] regula las transferencias y la disposición final en su numeral 5.1.5.1 y exige que la disposición se certifique. La eliminación de documentos electrónicos debe hacerse con borrado seguro (numeral 4.3.2.5). La guía del AGN para transferencias secundarias señala como requisitos previos, entre otros, la TRD o TVD aprobada o convalidada, el inventario en el FUID, la identificación de las series de conservación total o selección, la verificación de que los expedientes cerraron y terminaron su trámite, y la organización física con foliación y unidades de conservación adecuadas.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Condiciones previas de procedencia
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Antes de pensar en transferir, se verifican cuatro datos del expediente frente al instrumento: la serie (¿a qué serie corresponde y está en la TRD?), la retención (¿cuánto debe permanecer en la fase actual?), el productor (¿es la misma unidad que figura en el instrumento?) y el periodo (¿el documento pertenece al periodo cubierto por esa versión?). Un error en uno solo de esos datos puede llevar a transferir o a eliminar algo que no corresponde.
      p.mb-4(data-aos="fade-left") La siguiente tabla presenta los datos que se verifican antes de una transferencia y su estado en EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 12.] Datos previos a una transferencia
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th(width="20%") Dato
              th Pregunta de control
              th En EJ-047
          tbody
            tr.bg-c2
              td Serie
              td ¿Coincide el código del FUID, el del SGDEA y el de la TRD?
              td No coinciden: pendiente
            tr
              td Retención
              td ¿Se cumplió el tiempo en la fase actual, contado desde el cierre?
              td Depende de la fecha de cierre, aún discutida
            tr.bg-c2
              td Productor
              td ¿Es el despacho que figura en el instrumento?
              td Sí, según el inventario
            tr
              td Periodo
              td ¿El expediente corresponde al periodo de la versión aplicada?
              td Por confirmar
      p.mb-4(data-aos="fade-left") #[b Razonamiento modelado.] El especialista no pregunta ¿ya pasó el tiempo?, pregunta ¿con qué instrumento, versión y fecha de cierre cuento el tiempo?. Sin la fecha de cierre, ninguna cuenta es defendible; en EJ-047 las dos fuentes difieren en dos días, y esa diferencia, pequeña en apariencia, puede cambiar el año de inicio de la retención si el cierre cae cerca de un fin de año.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Error frecuente]
                p.mb-0 #[b Error:] transferir porque el expediente está lleno o hace mucho que no se consulta.
                p.mb-0 #[b Consecuencia:] transferencias que el archivo receptor no puede aceptar o documentos que se transfieren antes de cumplir su retención.
                p.mb-0 #[b Detección:] contrastar serie, retención, productor y periodo.
                p.mb-0 #[b Prevención:] hacer la verificación de los cuatro datos antes de preparar físicamente cualquier unidad.
      .row.bg-c4.mb-4
        .col-12
          .px-5
            p.mb-4 La siguiente figura representa las fases del archivo según el ciclo vital.
            .row.mb-5
              .col-12
                .titulo-sexto.color-acento-botones(data-aos="fade-left")
                  p.mb-0 #[b Figura 4.] Fases del archivo según el ciclo vital
                .row.mb-2
                  .col-12
                    .p-4.bg-c16
                      figure
                        img(src="@/assets/curso/temas/t3/img3.svg", alt="Diagrama del ciclo vital de los documentos. El archivo de gestión reúne los de uso continuo en la oficina productora. El archivo central conserva los de consulta menos frecuente durante la retención vigente. El archivo histórico recibe los de conservación permanente.", style="max-width: 1600px").m-auto
            .titulo-tercer-nivel.mb-4(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Disposición final y certificación
            p(data-aos="fade-left") Al agotarse la retención se aplica la disposición final que fija la TRD o la TVD: conservación total (los documentos tienen valor permanente), selección (se conserva una muestra o una parte, según criterios definidos) o eliminación (se destruyen por carecer de valores que justifiquen conservarlos). En el Acuerdo 001 de 2024, la ejecución de las transferencias y de la disposición final debe acreditarse con certificado (numeral 5.1.5.1), y la eliminación de documentos electrónicos exige borrado seguro (numeral 4.3.2.5).
            .row.align-items-center.mb-3
              .col-lg.mb-4mb-lg-0
                .p-5.bg-c8
                  p.mb-0 La disposición no se decide a partir de la apariencia del expediente. Un expediente judicial con conservación total que se confunde con uno de eliminación se pierde para siempre; el sentido contrario solo genera costos de almacenamiento. Por eso, ante la duda, se conserva y se consulta al responsable.
              .col-lg-auto
                figure
                  img(src="@/assets/curso/temas/t3/img9.png", alt="", style="max-width: 450px").m-auto
            p.mb-0 Cada disposición final exige condiciones antes de ejecutarse y tiene un riesgo si se aplica mal:
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img10.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p.text-center #[b Conservación total]
                p.mb-0 #[b Qué exige antes de ejecutarse.] Cierre comprobado y preparación para el archivo receptor.
                p.mb-0 #[b Riesgo si se aplica mal.] Transferencia rechazada por falta de condiciones. 
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img11.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p.text-center #[b Selección]
                p.mb-0 #[b Qué exige antes de ejecutarse.] Criterios de selección definidos en el instrumento.
                p.mb-0 #[b Riesgo si se aplica mal.] Muestra sin respaldo; pérdida de información relevante. 
        .col-10.col-md-6.col-lg-4
          figure
            img(src="@/assets/curso/temas/t3/img12.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c11
                p.text-center #[b Eliminación]
                p.mb-0 #[b Qué exige antes de ejecutarse.] Acto formal, certificado y, en electrónicos, borrado seguro.
                p.mb-0 #[b Riesgo si se aplica mal.] Pérdida irreversible.
      p.mb-0(data-aos="fade-left") #[b Práctica y transferencia.] El aprendiz clasifica tres situaciones como transferencia primaria, secundaria o disposición final y verifica los cuatro datos para EJ-047. Transfiere el análisis a un expediente cuya TRD fue actualizada después de su cierre. ¿Qué versión aplica y qué registro de cambios debe consultarse?
      Separador
      #t_3_3
      .titulo-segundo.color-acento-botones
        h2 3.3 Inventario FUID y conciliación
      p.mb-5(data-aos="fade-left") Situación de apertura. El inventario de la transferencia de EJ-047 y el sistema difieren en el código de serie y en la fecha final. El reto consiste en conciliar los dos registros sin corregir por conjetura.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 El FUID como instrumento de control
      .row.bg-c4.mb-4
        .col-12
          .px-5
            p(data-aos="fade-left") El #[b Formato Único de Inventario Documental (FUID)], que el Acuerdo 001 de 2024 incluye como Anexo 3, es el formato con el que se inventarian los documentos para su control.
            p.mb-5(data-aos="fade-left") El artículo 26 de la Ley 594 de 2000 obliga a las entidades públicas a elaborar inventarios de sus documentos para controlarlos en todas sus fases. Un inventario de este tipo reúne datos como el productor, la serie o el asunto, las fechas extremas, la unidad de conservación, el número de folios, el soporte y las notas. Los campos exactos se verifican en el texto del anexo vigente.
            .titulo-tercer-nivel.mb-4(data-aos="fade-right")
              img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
              h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Conciliar: qué es y cómo se hace
            p.mb-4(data-aos="fade-left") Conciliar es comparar dos registros que deberían describir lo mismo y explicar cada diferencia. No es igualar los registros, sino entender por qué difieren, con evidencia. En una transferencia se concilia el FUID con el SGDEA en cinco aspectos (productor, código de serie, fechas extremas, unidades documentales, incluidos los anexos, e identificadores) siguiendo estos pasos:
            .row.justify-content-center.align-items-center.mb-4
              .col-lg-10
                PasosA.color-acento-contenido(tipo="n")
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Extraer
                      p.mb-0 Se extraen del FUID y del SGDEA los datos de la unidad a transferir.
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t3/img13.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t3/img14.png', alt='')
                    .col-md
                      h5.txt-p1 Comparar
                      p.txt-p1.mb-0 Se comparan campo por campo y se marcan las diferencias.
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Clasificar
                      p.mb-0 Cada diferencia se clasifica como de forma (formato, escritura), de dato (valor distinto) o de contenido (pieza faltante o sobrante).
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t3/img15.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t3/img16.png', alt='')
                    .col-md
                      h5.txt-p1 Buscar la fuente que decide
                      p.txt-p1.mb-0 La TRD decide la serie; el registro de cierre, la fecha, y el índice y la carpeta, las unidades.
                  .row.align-items-center
                    .col-md.mb-4.mb-md-0
                      h5 Registrar
                      p.mb-0 Se registran la diferencia, la fuente consultada y la acción propuesta. No se corrige antes de registrar.
                    .col-md-auto
                      figure
                        img(src='@/assets/curso/temas/t3/img17.png', alt='')
                  .row.align-items-center
                    .col-md-auto.mb-4.mb-md-0
                      figure
                        img(src='@/assets/curso/temas/t3/img18.png', alt='')
                    .col-md
                      h5.txt-p1 Volver a cotejar
                      p.txt-p1.mb-0 Se repite el cotejo después de cada subsanación.
            p.mb-0(data-aos="fade-left") La siguiente tabla presenta la conciliación entre el FUID y el SGDEA para EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 13.] Conciliación FUID y SGDEA de EJ-047 (datos ficticios)
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th Aspecto
              th FUID
              th SGDEA
              th Fuente que decide
              th Acción propuesta
          tbody
            tr.bg-c2
              td Código de serie
              td 900.10
              td 900.20
              td TRD aprobada y vigente
              td Verificar la TRD; corregir el registro equivocado con autorización
            tr
              td Fecha final
              td 30/05/2024
              td 28/05/2024
              td Registro del evento de cierre
              td Solicitar el registro; no ajustar hasta recibirlo
            tr.bg-c2
              td Unidades
              td 1 carpeta física y 1 electrónica
              td Incluye un anexo adicional
              td Índice firmado y carpeta
              td Regularizar el anexo y volver a inventariar
            tr
              td Identificador
              td EJ-047
              td EJ-047
              td Radicación del proceso
              td Sin diferencia
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Importante]
                p.text-white.mb-0 Detectar antes de corregir. Si se ajusta el inventario al sistema (o el sistema al inventario) sin registrar la diferencia, se pierde la evidencia de dónde estuvo el error y no puede decidirse si se repite en otros expedientes.
      p.mb-4(data-aos="fade-left") Razonamiento modelado. El especialista no pregunta ¿cuál fuente tiene razón?. Pregunta ¿qué fuente tiene autoridad sobre este dato?. La serie se decide con la TRD; la fecha de cierre, con el registro del evento que cerró el expediente; el contenido, con el índice firmado. Una discrepancia se resuelve con la fuente de autoridad, no con la más reciente ni con la más cómoda.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Error frecuente]
                p.mb-0 #[b Error:] igualar el FUID al sistema porque el sistema es más confiable.
                p.mb-0 #[b Consecuencia:] se perpetúa un error del sistema en el inventario.
                p.mb-0 #[b Detección:] comprobar el dato contra la fuente de autoridad.
                p.mb-0 #[b Prevención:] documentar la fuente de autoridad de cada campo antes de conciliar.
      p.mb-4 La siguiente figura presenta la secuencia de la conciliación.
      .row.bg-c4.mb-4
        .col-12
          .px-5
            .row.mb-4
              .col-12
                .titulo-sexto.color-acento-botones(data-aos="fade-left")
                  p.mb-0 #[b Figura 5.] Secuencia de la conciliación
                .row.mb-2
                  .col-12
                    .p-4.bg-c16
                      figure
                        img(src="@/assets/curso/temas/t3/img4.svg", alt="Diagrama de siete pasos para conciliar el Formato Único de Inventario Documental y el sistema. Se extraen los datos, se comparan campo por campo, se clasifica la diferencia y se busca la fuente de autoridad. Luego se registra la diferencia sin corregirla, se subsana con autorización y se repite el cotejo.", style="max-width: 1600px").m-auto
            .row.align-items-center.mb-4
              .col-lg-6.mb-4.mb-lg-0
                figure
                  img(src="@/assets/curso/temas/t3/img19.png", alt="", style="max-width: 560px").m-auto
              .col-lg-6
                p #[b Tipos de diferencias y prioridad]
                p.mb-0 No todas las diferencias pesan igual. Se priorizan según su efecto sobre la capacidad de recuperar y entender el expediente. Una diferencia de escritura (por ejemplo, un espacio en un código) se corrige con una nota; una diferencia de serie o de fechas extremas puede cambiar la disposición final; una pieza faltante o sobrante compromete la unidad del expediente.
            p.mb-4(data-aos="fade-left") La siguiente tabla organiza los tipos de diferencia según su efecto y su prioridad.
            .titulo-sexto.color-acento-botones(data-aos="fade-left")
              p.mb-0 #[b Tabla 14.] Priorización de diferencias
            .tabla-a.color-primario(data-aos="fade-right")
              table
                thead
                  tr
                    th Tipo de diferencia
                    th Ejemplo
                    th Efecto
                    th Prioridad
                tbody
                  tr.bg-c2
                    td De forma
                    td Código escrito con guion en una fuente y con punto en la otra
                    td Dificulta la búsqueda
                    td Baja
                  tr
                    td De dato
                    td Fecha final distinta
                    td Puede cambiar el cómputo de la retención
                    td Alta
                  tr.bg-c2
                    td De contenido
                    td Anexo presente en el sistema y ausente en el inventario
                    td Compromete la unidad y la entrega
                    td Alta
                  tr
                    td De identificador
                    td Radicación distinta
                    td Puede indicar otro expediente
                    td Crítica
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Reflexione]
                p.mb-0 Si en una relación de 30 unidades hay diez diferencias de forma y una de identificador, ¿por cuál se empieza y por qué?
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Ejemplo con una relación de varias unidades
      p.mb-4(data-aos="fade-left") En una transferencia real rara vez se concilia una sola unidad. La relación de varias unidades se trabaja en una tabla de conciliación con una fila por unidad y una columna por aspecto, de modo que las diferencias se vean de un vistazo. El ejemplo siguiente es ficticio.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 15.] Conciliación de varias unidades (datos ficticios)
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th Unidad
              th Serie coincide
              th Fechas coinciden
              th Folios o archivos coinciden
              th Estado de la conciliación
          tbody
            tr.bg-c2
              td U-01
              td Sí
              td Sí
              td Sí
              td Sin diferencias
            tr
              td U-02
              td Sí
              td No (2 días)
              td Sí
              td Pendiente de registro del evento de cierre
            tr.bg-c2
              td U-03
              td No
              td Sí
              td Sí
              td Pendiente de verificar contra la TRD
            tr
              td U-04
              td Sí
              td Sí
              td No (un anexo)
              td Pendiente de regularizar el índice
      .row
        .col-lg.mb-4.mb-lg-0(data-aos="fade-left")
          .p-4.bg-c15
            p.mb-0 Con esta tabla, la prioridad es clara. U-03 y U-04 comprometen la identidad y la unidad de las unidades; U-02 afecta el cómputo; U-01 puede pasar a la siguiente etapa. Una conciliación así permite además detectar patrones, por ejemplo si todas las diferencias de serie vienen de la misma oficina o del mismo periodo, lo que apunta a una causa común y no a errores aislados.
        .col-lg-auto.mb-4.mb-lg-0(data-aos="fade-down")
          figure
            img(src="@/assets/curso/temas/t3/img20.png", alt="", style="max-width: 245px").m-auto
        .col-lg(data-aos="fade-right")
          figure.mb-3.d-none.d-lg-block
            img(src="@/assets/curso/temas/t3/img5.svg", alt="", style="max-width: 50px")
          p.mb-0 #[b Práctica y transferencia.] El aprendiz concilia los cuatro aspectos del inventario de EJ-047 y propone una acción para cada diferencia. Transfiere el procedimiento a una relación de transferencia con 30 unidades en la que tres cajas tienen fechas extremas distintas en las dos fuentes. ¿Cómo prioriza y cómo registra?
      Separador
      #t_3_4
      .titulo-segundo.color-acento-botones
        h2 3.4 Preparación y preservación
      p.mb-4(data-aos="fade-left") #[b Situación de apertura.] Aun con el inventario conciliado, una unidad puede no estar lista: una carpeta con folios fuera de orden, un archivo que no abre, un índice sin firma. Por eso, es necesario controlar la preparación de las unidades físicas y electrónicas.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Preparación de la unidad física
      p.mb-4(data-aos="fade-left") La guía del AGN para transferencias secundarias, que sirve de referencia por su nivel de detalle, describe la preparación física en las siguientes etapas:
      .row.align-items-center.mb-2
        .col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src="@/assets/curso/temas/t3/img21.png", alt="", style="max-width: 380px").m-auto
        .col-lg-8(data-aos="fade-left")
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
            .row(titulo="Clasificación")
              .col-12
                p.mb-0 Se clasifica la documentación según la TRD o la TVD.
            .row(titulo="Ordenación")
              .col-12
                p.mb-0 Se ordenan los documentos en la secuencia del trámite.
            .row(titulo="Depuración")
              .col-12
                p.mb-0 Se retiran duplicados, hojas en blanco y material de apoyo. Se hace con autorización y registro, nunca por iniciativa individual, y en un expediente judicial no se retira ninguna pieza sin acto formal.
            .row(titulo="Foliación")
              .col-12
                p.mb-0 Se folia a lápiz por unidad de conservación.
            .row(titulo="Descripción")
              .col-12
                p.mb-0 Se describen las unidades para su identificación y control.
            .row(titulo="Conservación")
              .col-12
                p.mb-0 Se usan cajas y carpetas de calidad de archivo con rótulos normalizados.
      p.mb-5(data-aos="fade-left") La guía también indica que la verificación previa a la entrega revisa el total de las unidades contra el inventario.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Preparación de la unidad electrónica
      p.mb-4(data-aos="fade-left") La preparación electrónica comprende cinco controles, que se describen a continuación:
      .row.bg-c10.mb-4
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Índice]
                    p.mb-0 El índice electrónico está completo y firmado.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img22.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Metadatos]
                    p.mb-0 Los metadatos están completos y son consistentes con el inventario.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img23.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Formatos]
                    p.mb-0 Las piezas están en formatos aptos para su conservación, como PDF/A para texto, según la recomendación del AGN.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img24.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Integridad]
                    p.mb-0 La integridad se verifica mediante huellas digitales, que se comparan antes y después de cada procedimiento.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img25.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Apertura]
                    p.mb-0 Se comprueba que cada archivo puede abrirse.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img26.png", alt="", style="max-width: 450px").m-auto
      p.mb-4(data-aos="fade-left") La siguiente tabla compara los controles de preparación de la unidad física y de la electrónica, e indica cuándo detienen la conformidad.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 16.] Controles de preparación
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th(width="20%") Control
              th Unidad física
              th Unidad electrónica
              th Detiene la conformidad si...
          tbody
            tr.bg-c2
              td Orden
              td Folios en la secuencia del trámite
              td Índice con el orden del trámite
              td Hay piezas fuera de secuencia sin explicación
            tr
              td Integridad
              td Folios completos; sin tachaduras no explicadas
              td Huellas registradas y coincidentes
              td Falta un folio o cambia una huella sin registro
            tr.bg-c2
              td Índice
              td Anotación completa de folios
              td Índice firmado y coincidente con la carpeta
              td El índice no coincide con la unidad
            tr
              td Metadatos
              td Rótulos con los datos del inventario
              td Metadatos completos y coincidentes
              td Hay datos distintos entre rótulo, FUID y sistema
            tr.bg-c2
              td Condiciones de entrega
              td Cajas y carpetas adecuadas
              td Formato y medio aptos
              td Una pieza no puede localizarse, abrirse o comprobarse
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Importante]
                p.text-white.mb-0 La regla de detención: si una pieza no puede localizarse, abrirse o comprobarse, la unidad no puede declararse conforme. Se registra la incidencia y se detiene la entrega.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Entrega y acta
      .row.mb-2
        .col-lg-8(data-aos="fade-left")
          .row.mb-3
            .col-lg-auto.pe-lg-0.mb-4.mb-lg-0
              figure
                img(src="@/assets/curso/temas/t3/img27.png", alt="", style="max-width: 380px").m-auto
            .col-lg.bg-c3
              .p-4
                p.mb-0 La entrega se formaliza con un acta firmada por quien entrega y quien recibe, que según la guía del AGN indica fecha, fondo, fechas extremas, volumen o soporte y el número de registros del inventario. Mientras no exista el acta, la custodia y la responsabilidad no se han trasladado. Por eso cualquier subsanación posterior a la firma del acta requiere un nuevo registro y no un ajuste silencioso.
          p #[b Razonamiento modelado.] Con el anexo de pruebas fuera del índice, la unidad electrónica de EJ-047 no puede declararse conforme aunque todo lo demás esté en orden, porque el control de índice falla, y falla en una pieza sustancial. La decisión no es casi lista, es condicionada a la regularización del anexo.
        .col-lg-4(data-aos="fade-right")
          figure
            img(src="@/assets/curso/temas/t3/img28.png", alt="", style="max-width: 380px").m-auto
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Error frecuente]
                p.mb-0 #[b Error:] declarar lista una unidad porque solo falta un anexo.
                p.mb-0 #[b Consecuencia:] el archivo receptor recibe un expediente cuyo índice no refleja su contenido.
                p.mb-0 #[b Detección:] aplicar los cinco controles sin excepciones.
                p.mb-0 #[b Prevención:] tratar cualquier fallo de índice como detención de la conformidad.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Subsanaciones durante la preparación
      p.mb-4(data-aos="fade-left") Durante la preparación aparecen cosas que corregir, como un folio sin numerar, un rótulo erróneo o un archivo sin metadatos. Las subsanaciones se rigen por tres reglas:
      .row.justify-content-center.mb-4(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img29.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Autorización]
                p.text-center.mb-0 Se hacen con autorización de quien tiene la competencia. 
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t3/img30.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Registro]
                p.text-center.mb-0 Dejan registro de lo que había antes y de lo que se hizo. 
        .col-10.col-md-6.col-lg-4
          figure
            img(src="@/assets/curso/temas/t3/img31.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Verificación]
                p.text-center.mb-0 Se verifican después con un nuevo cotejo.
      .row.mb-4
        .col-lg-auto.pe-lg-0.d-none.d-lg-block
          figure
            img(src="@/assets/curso/temas/t3/img32.png", alt="", style="max-width: 380px").m-auto
        .col-lg.bg-c3
          .p-4
            p.mb-0 La corrección de folios, por ejemplo, sigue la práctica de tachar de forma oblicua el número equivocado y escribir el correcto, sin borrar, de modo que el error siga siendo legible.
      p.mb-4(data-aos="fade-left") La siguiente tabla indica, para cada subsanación, quién la autoriza, cómo se registra y cómo se verifica.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 17.] Subsanaciones y su control
      .tabla-a.color-primario.mb-5(data-aos="fade-right")
        table
          thead
            tr
              th Subsanación
              th Quién autoriza
              th Registro
              th Verificación posterior
          tbody
            tr.bg-c2
              td Foliar una pieza sin número
              td Responsable del expediente
              td Nota con el folio asignado y la fecha
              td Revisar la secuencia de folios
            tr
              td Corregir un rótulo
              td Responsable del archivo
              td Constancia del rótulo anterior y del nuevo
              td Cotejar rótulo, FUID y sistema
            tr.bg-c2
              td Completar metadatos
              td Responsable del expediente
              td Pista de auditoría y nota
              td Cotejar metadatos con el inventario
            tr
              td Incorporar un anexo al índice
              td Quien tenga competencia sobre el expediente
              td Nueva versión del índice; índice anterior conservado
              td Cotejar índice y carpeta
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Entrega electrónica y consulta posterior
      p.mb-4(data-aos="fade-left") La entrega electrónica incluye los archivos, el índice firmado, los metadatos y las huellas digitales registradas. Quien recibe comprueba esas huellas contra las entregadas; si coinciden, se tiene evidencia de que lo recibido es lo que se entregó. Además, la entrega debe conservar las condiciones de consulta: las marcas de reserva, los permisos y la relación con las piezas físicas que el expediente tenga. Un expediente que llega íntegro pero sin sus restricciones de acceso expone información que debía permanecer reservada.
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Tener en cuenta]
                p.mb-0 La entrega se prueba antes de la firma del acta: se abre una muestra de los archivos en el destino y se comparan huellas. Así se evita descubrir problemas de lectura cuando el custodio original ya ha liberado su copia.
      p.mb-0(data-aos="fade-left") #[b Práctica y transferencia.] El aprendiz aplica los cinco controles a la unidad física y a la electrónica de EJ-047 y decide cuáles detienen la conformidad. Transfiere a un caso en el que un archivo electrónico no abre. ¿Qué registra, qué solicita y qué impide?
      Separador
      #t_3_5
      .titulo-segundo.color-acento-botones
        h2 3.5 Verificación y decisión de cierre
      p.mb-5(data-aos="fade-left") #[b Situación de apertura.] Reunidos el análisis de procedencia, la conciliación y los controles de preparación, el despacho debe decidir el estado de cierre de EJ-047. La recomendación automatizada dice lista; la decisión debe sustentarse con otra evidencia.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Estados de cierre: conforme, condicionado y no conforme
      p.mb-4(data-aos="fade-left") Para comunicar el resultado de la verificación se proponen tres estados, conforme, condicionado y no conforme (propuesta de este material, no una clasificación legal). Cada uno se explica a continuación con su aplicación en EJ-047:
      .row.bg-c10.mb-5
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Conforme]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cuándo aplica.] Todos los controles cumplidos, con evidencia.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué ocurre.] Se procede a la entrega con acta.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Ejemplo en EJ-047.] Se daría si las diferencias se hubiesen resuelto y el índice coincidiera.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img33.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Condicionado]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cuándo aplica.] Controles esenciales cumplidos; incidencias subsanables identificadas.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué ocurre.] Entrega sujeta a subsanación y nuevo cotejo.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Ejemplo en EJ-047.] Diferencia de fecha explicada por el registro y anexo por regularizar con autorización.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img34.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b No conforme]
                    ul.lista-ul.mb-0
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Cuándo aplica.] Incidencia que impide la transferencia o el cierre.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Qué ocurre.] Se detiene; se corrige y se vuelve a verificar.
                      li.d-flex
                        i.fas.fa-circle-check
                        |
                        p.mb-0 #[b Ejemplo en EJ-047.] Serie sin respaldo en la TRD o pieza que no puede localizarse.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img35.png", alt="", style="max-width: 450px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Incidencias, acciones correctivas y trazabilidad
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img36.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Cada incidencia se registra con cinco datos: el hallazgo (qué se encontró), la fuente contrastada (con qué se comparó), el responsable de la subsanación, la acción correctiva propuesta y la evidencia de subsanación esperada. Después de cada subsanación se vuelve a cotejar, pues una corrección no se da por cumplida hasta que el cotejo la confirma.
      p.mb-4(data-aos="fade-left") La siguiente tabla presenta el registro de incidencias de cierre de EJ-047.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 18.] Registro de incidencias de cierre
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th(width="10%") Incidencia
              th Hallazgo
              th Fuente contrastada
              th Responsable
              th Acción y evidencia de subsanación
          tbody
            tr.bg-c2
              td I-1
              td Código de serie distinto entre FUID y SGDEA
              td TRD aprobada y vigente
              td Responsable del archivo
              td Corregir el registro erróneo; nuevo cotejo con ambos
            tr
              td I-2
              td Fecha final distinta (30/05 y 28/05)
              td Registro del evento de cierre
              td Responsable del expediente
              td Aportar el registro; ajustar el campo erróneo con anotación
            tr.bg-c2
              td I-3
              td Anexo fuera del índice
              td Índice firmado, carpeta e historial
              td Responsable del expediente
              td Incorporar al índice con autorización; nueva versión del índice
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Tener en cuenta]
                p.text-white.mb-0 Las acciones correctivas no se confunden con la corrección silenciosa. Cada una deja un rastro: quién autorizó, quién la hizo, cuándo y con qué evidencia. Así, quien consulte el expediente más adelante puede entender qué ocurrió.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 La decisión integradora y la recomendación automatizada
      .row.bg-c4.mb-5
        .col-12
          .px-5
            p.mb-4(data-aos="fade-left") La decisión final integra los criterios de todo el recorrido: la correspondencia entre piezas e índice, los metadatos y el historial, la firma y la integridad, la preservación y el acceso, y ahora el inventario y la preparación. La recomendación automatizada transferencia lista se revisa con la misma disciplina que las anteriores: ¿en qué registros se apoya?, ¿qué controles consideró?, ¿qué no podía saber? Una herramienta que no tiene acceso al FUID, a la TRD aprobada ni al índice firmado no puede declarar lista una transferencia.
            .row.align-items-center.mb-4
              .col-lg.mb-4.mb-lg-0
                .p-4.bg-c6
                  p.mb-0 En EJ-047 la decisión sustentada es condicionado, porque los controles esenciales no están completos: hay un código de serie sin respaldo definido y un anexo sin regularizar. Sin embargo, las incidencias son subsanables, con responsable y evidencia esperada. La entrega se aplaza hasta cerrar las tres incidencias y repetir el cotejo. La herramienta queda registrada como apoyo cuya recomendación no fue aceptada, con el motivo.
              .col-lg-auto
                figure
                  img(src="@/assets/curso/temas/t3/img37.png", alt="", style="max-width: 240px").m-auto
            .row.mb-4
              .col-12(data-aos="fade-right")
                .p-4.bg-c14
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p.text-white #[b Reflexione]
                      p.text-white.mb-0 Si el despacho firmara el acta de entrega con la recomendación lista, ¿quién respondería ante el archivo receptor por las diferencias que nadie registró?
            .row.mb-4
              .col-12(data-aos="fade-right")
                .p-4.bg-c15
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p #[b Para recordar]
                      p.mb-0 El sistema informa, el registro comprueba, la persona decide y responde. Ningún estado de cierre se delega en una herramienta.
            p.mb-4(data-aos="fade-left") La siguiente figura resume la secuencia que conduce a la decisión de cierre.
            .row
              .col-12
                .titulo-sexto.color-acento-botones(data-aos="fade-left")
                  p.mb-0 #[b Figura 6.] Secuencia hacia la decisión de cierre
                .row.mb-2
                  .col-12
                    .p-4.bg-c16
                      figure
                        img(src="@/assets/curso/temas/t3/img6.svg", alt="Diagrama de la decisión de cierre. Se verifican la serie, la retención, el productor y el período. Se coteja el inventario con el sistema, se controla la preparación y se registran las incidencias. Tras subsanarlas, se repite el cotejo y se decide el estado de cierre.", style="max-width: 1600px").m-auto
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Informe de cierre
      p(data-aos="fade-left") La decisión se comunica en un informe breve y verificable. Tiene seis partes: identificación de la unidad, alcance de las verificaciones, estado de cierre, incidencias con su tratamiento, evidencias que se anexan y decisión solicitada. Quien lo lee debe poder repetir cualquier verificación a partir de lo anexado.
      p.mb-4(data-aos="fade-left") Aplicada a EJ-047, la estructura del informe de cierre queda así:
      .row.bg-c10.mb-4
        .col-12
          .p-5
            .tarjeta.tarjeta--azul1.p-4
              SlyderA(tipo="b")
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Identificación]
                    p.mb-0 Expediente EJ-047; unidades física y electrónica.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img38.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Alcance]
                    p.mb-0 Serie, retención, productor y periodo; conciliación FUID y sistema; controles de preparación.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img39.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Estado]
                    p.mb-0 Condicionado.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img40.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Incidencias]
                    p.mb-0 I-1 código de serie; I-2 fecha final; I-3 anexo fuera del índice, cada una con responsable y evidencia esperada.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img41.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Anexos]
                    p.mb-0 Tabla de conciliación, registro de incidencias, constancias solicitadas, resultado de la revisión de la recomendación automatizada.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img42.png", alt="", style="max-width: 450px").m-auto
                .row.justify-content-center.align-items-center.my-lg-4
                  .col-lg-5.mb-4.mb-lg-0
                    p #[b Decisión solicitada]
                    p.mb-0 Autorizar las subsanaciones y aplazar la entrega hasta repetir el cotejo.
                  .col-lg-5
                    figure
                      img(src="@/assets/curso/temas/t3/img43.png", alt="", style="max-width: 450px").m-auto
      .row.mb-5
        .col-12(data-aos="fade-right")
          .p-4.bg-c15
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p #[b Tener en cuenta]
                p.mb-0 El informe no cita la recomendación de la herramienta como fundamento. Si se menciona, es para declarar que se revisó y por qué no se aceptó.
      .titulo-tercer-nivel.mb-4(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t2/img3.png')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Registro del uso de IA y límites de su recomendación
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-4(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img44.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 Cuando una herramienta participa en la preparación o en la verificación de una transferencia, el informe declara su uso: qué se le entregó (siempre anonimizado), qué se le pidió, qué respondió y cuáles de sus afirmaciones se verificaron.
          br
          br
          | Esa declaración protege a quien decide y permite a un tercero evaluar el peso de cada afirmación. El Acuerdo PCSJA24-12243 de 2024 y las exigencias de control humano que recogió la jurisprudencia constitucional van en el mismo sentido.
      p.mb-4(data-aos="fade-left") La siguiente tabla analiza los límites de la recomendación automatizada frente a los registros que habría debido consultar.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 19.] Límites de una recomendación automatizada
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th Recomendación de la herramienta
              th Registro que habría debido consultar
              th ¿Podía saberlo?
              th Tratamiento
          tbody
            tr.bg-c2
              td Transferencia lista
              td FUID, TRD, índice firmado, pista de auditoría
              td No, si no recibió esos registros
              td No se acepta; se decide con los controles
            tr
              td La serie es 900.20
              td TRD aprobada
              td Solo si recibió la TRD
              td Se contrasta con la TRD
            tr.bg-c2
              td Las fechas coinciden
              td Registro del evento de cierre
              td No, si solo vio el inventario
              td Se contrasta con el registro
      .row.mb-4
        .col-12(data-aos="fade-right")
          .p-4.bg-c14
            .row.align-items-center
              .col-md-auto.mb-3.mb-md-0
                figure
                  img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
              .col
                p.text-white #[b Reflexione]
                p.text-white.mb-0 ¿Qué información tendría que tener una herramienta para que su recomendación fuera útil como insumo, y quién verificaría que la usó?
      p.mb-0(data-aos="fade-left") #[b Práctica y transferencia.] El aprendiz clasifica el estado de cierre de EJ-047 y redacta el registro de incidencias con los cinco datos. Después transfiere la decisión a otra transferencia en la que todo cuadra, salvo que el índice no está firmado. ¿Qué estado corresponde y qué evidencia lo cambiaría?

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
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
