<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 El reto integrador: el expediente EJ-047 bajo revisión
      .row.mb-4
        .col-12.bg-c12.shadow-lg
          .row.align-items-center
            .col-lg-8(data-aos="fade-left")
              .p-4
                p.mb-0 Un despacho judicial debe continuar la gestión de un proceso cuyo expediente, identificado como EJ-047, reúne documentos físicos y electrónicos con inconsistencias de organización, integridad y trazabilidad. El aprendiz asume el rol de servidor de la Rama Judicial responsable de apoyar la gestión documental. Para ello, evalúa las inconsistencias, contrasta la información, determina las acciones que permiten recuperar la confiabilidad del expediente y usa la inteligencia artificial como apoyo, sin sustituir su criterio profesional. Al final decide, con argumentos verificables, si el expediente cuenta con condiciones documentales suficientes para continuar su trámite o si requiere correcciones y reportes previos.
            .col-lg-4(data-aos="fade-right")
              figure
                img(src="@/assets/curso/temas/t1/img3.svg", alt="", style="max-width: 330px").m-auto
      p.mb-4(data-aos="fade-right") Este componente retoma el expediente en su fase electrónica y luego en su fase de transferencia. La Tabla 1 presenta las piezas electrónicas que serán objeto de revisión.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 1.] Expediente EJ-047: piezas electrónicas bajo revisión
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          caption #[b Nota.] Caso ficticio con fines formativos.
          thead
            tr
              th(style="width: 10%") N.º
              th(style="width: 25%") Pieza electrónica
              th(style="width: 20%") En el índice
              th Estado inicial
          tbody
            tr.bg-c2
              td 01
              td Auto admisorio (PDF)
              td Sí
              td Firma en imagen gráfica
            tr
              td 02
              td Memorial de actuación, versión A
              td Sí
              td Fecha 12/03/2024
            tr.bg-c2
              td 03
              td Memorial de actuación, versión B
              td Sí
              td Mismo nombre base; no hay historial concluyente de quién la cargó
            tr
              td 04
              td Providencia del 18/04/2024
              td Sí
              td Firma solo gráfica; verificación sin evidencia del método
            tr.bg-c2
              td 05
              td Anexo de pruebas
              td No figura
              td Almacenado sin correspondencia en el índice
            tr
              td 06
              td Informe técnico
              td Sí
              td Controles de acceso y respaldo sin acreditar
      .row.align-items-center.mb-4
        .col-lg-6.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src="@/assets/curso/temas/t1/img2.png", alt="", style="max-width: 600px").m-auto
        .col-lg-6(data-aos="fade-left")
          .p-4.bg-c3
            figure.mb-4
              img(src="@/assets/curso/temas/t1/img1.svg", alt="", style="max-width: 80px")
            p.mb-0 Dos preguntas rectoras orientan el recorrido. La primera es qué verificaciones permiten sustentar la confiabilidad del expediente sin confundir digitalización, alertas del sistema y evidencia documental. La segunda es qué comprobaciones deben cumplirse antes de transferir o cerrar un expediente, sin perder su integridad, trazabilidad ni condiciones de consulta.
      .row.bg-c4
        .col-12
          .px-5
            p(data-aos="fade-right") La siguiente figura resume la ruta que sigue el reto integrador en este componente.
            .row.mb-4
              .col-12
                .titulo-sexto.color-acento-botones(data-aos="fade-left")
                  p.mb-0 #[b Figura 1.] Ruta del reto integrador
                .row.mb-2
                  .col-12
                    .p-4.bg-c16
                      figure
                        img(src="@/assets/curso/temas/t1/img2.svg", alt="Diagrama de flujo del reto EJ-047. La revisión de las piezas, el índice, la firma y los registros da paso a la verificación del expediente electrónico. Luego se concilia el inventario con el sistema y se prepara la transferencia. El cierre puede ser conforme, condicionado o no conforme.", style="max-width: 1600px").m-auto
                .row
                  .col-12
                    .p-2.bg-c2
                      p.mb-0 #[b Nota.] Caso ficticio con fines formativos.
            .row.mb-4
              .col-12(data-aos="fade-right")
                .p-4.bg-c14
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p.text-white #[b Importante]
                      p.text-white.mb-0 Los datos del caso, así como los códigos de serie, fechas y tiempos de retención que se usan como ejemplo, son ficticios. Para aplicar un instrumento real se consulta la versión aprobada y vigente de cada despacho.
            .row
              .col-12(data-aos="fade-right")
                .p-4.bg-c15
                  .row.align-items-center
                    .col-md-auto.mb-3.mb-md-0
                      figure
                        img(src="@/assets/curso/temas/t1/img11.png", alt="", style="max-width: 80px").m-auto
                    .col
                      p #[b Tener en cuenta]
                      p.mb-0 El asistente de IA que aparece en el caso es simulado. En la práctica, cualquier uso de IA con información judicial se ajusta a los lineamientos institucionales y a la protección de datos personales.
            Separador
            #t_1_1
            .titulo-segundo.color-acento-botones
              h2 1.1 Cómo se razona en este componente
            p(data-aos="fade-right") Cada tema parte de una situación de EJ-047, presenta el marco conceptual y normativo, propone un procedimiento, modela el razonamiento de un especialista, describe errores frecuentes y cierra con una práctica y una transferencia. En todos los casos se distinguen cinco tipos de enunciado, y solo los hechos y las normas sustentan una conclusión:
      .row.justify-content-center(data-aos="fade-left")
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t1/img4.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Hecho]
                p.text-center.mb-0 Lo que se encuentra y se comprueba en el expediente.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t1/img5.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Norma]
                p.text-center.mb-0 Lo que ordena una disposición vigente.
        .col-10.col-md-6.col-lg-4.mb-4
          figure
            img(src="@/assets/curso/temas/t1/img6.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Recomendación]
                p.text-center.mb-0 Lo que sugiere una guía.
        .col-10.col-md-6.col-lg-4.mb-4.mb-md-0
          figure
            img(src="@/assets/curso/temas/t1/img7.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Ejemplo]
                p.text-center.mb-0 Una ilustración ficticia.
        .col-10.col-md-6.col-lg-4
          figure
            img(src="@/assets/curso/temas/t1/img8.png", alt="", style="max-width: 450px").m-auto
          .row
            .col-12
              .p-4.bg-c5
                p.text-center #[b Opinión]
                p.text-center.mb-0 Una valoración sin soporte.
      Separador
      #t_1_2
      .titulo-segundo.color-acento-botones
        h2 1.2 Roles y responsabilidades en la revisión
      .row.bg-c4.mb-4
        .col-12
          .px-5
            p.mb-4(data-aos="fade-right") En la revisión de EJ-047 intervienen varios roles, cada uno con una responsabilidad y un límite definidos, que se describen a continuación:
            .row.align-items-center
              .col-lg-4.mb-4.mb-lg-0(data-aos="fade-right")
                figure
                  img(src="@/assets/curso/temas/t1/img9.png", alt="", style="max-width: 450px").m-auto
              .col-lg-8(data-aos="fade-left")
                AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
                  .row(titulo="Servidor de apoyo documental (rol del aprendiz)")
                    .col-12
                      p.mb-0 #[b Responsabilidad en el caso.] Contrastar, documentar y proponer controles.
                      p.mb-0 #[b Límite.] No modifica piezas ni índice sin autorización.
                  .row(titulo="Responsable del expediente")
                    .col-12
                      p.mb-0 #[b Responsabilidad en el caso.] Decidir sobre correcciones, incorporaciones y transferencia.
                      p.mb-0 #[b Límite.] Decide con base en el reporte y sus soportes.
                  .row(titulo="Administración del sistema")
                    .col-12
                      p.mb-0 #[b Responsabilidad en el caso.] Entregar registros, historial y permisos.
                      p.mb-0 #[b Límite.] No interpreta el valor documental.
                  .row(titulo="Herramienta de IA")
                    .col-12
                      p.mb-0 #[b Responsabilidad en el caso.] Proponer qué revisar y ordenar información.
                      p.mb-0 #[b Límite.] No decide ni certifica.
            Separador
            #t_1_3
            .titulo-segundo.color-acento-botones
              h2 1.3 Mapa de evidencias del reto
            p.mb-0(data-aos="fade-right") El reto se resuelve acumulando evidencia. Cada tema aporta un producto que alimenta la decisión final sobre EJ-047; ninguno es un fin en sí mismo. La siguiente tabla relaciona cada tema con su producto y con la pregunta del reto que ayuda a responder.
      .titulo-sexto.color-acento-botones(data-aos="fade-left")
        p.mb-0 #[b Tabla 2.] Productos de cada tema
      .tabla-a.color-primario.mb-4(data-aos="fade-right")
        table
          thead
            tr
              th Tema
              th Producto que aporta
              th Pregunta del reto que ayuda a responder
          tbody
            tr.bg-c2
              td Documentos y expediente electrónico
              td Cotejo entre piezas, índice y referencias cruzadas
              td ¿Qué contiene realmente el expediente?
            tr
              td SGDEA, metadatos y trazabilidad
              td Constancias de responsable y evento; lectura del historial
              td ¿Quién incorporó qué y cuándo?
            tr.bg-c2
              td Mensajes de datos, firma e integridad
              td Constancia de verificación de la firma
              td ¿Qué se puede afirmar de la autenticidad?
            tr
              td Preservación, acceso y análisis asistido
              td Registro de riesgos y contraste de alertas
              td ¿Qué no está acreditado?
            tr.bg-c2
              td Ciclo vital y transferencias
              td Verificación de serie, retención, productor y periodo
              td ¿Con qué instrumento se decide?
            tr
              td Inventario FUID y conciliación
              td Conciliación FUID y sistema
              td ¿Los registros describen lo mismo?
            tr.bg-c2
              td Preparación y preservación
              td Controles de preparación
              td ¿Las unidades están listas?
            tr
              td Verificación y decisión de cierre
              td Estado de cierre e incidencias
              td ¿El expediente continúa, se transfiere o se corrige antes?

</template>

<script>
export default {
  name: 'Tema1',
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
