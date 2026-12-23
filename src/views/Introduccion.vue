<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      .row.align-items-center.mb-4
        .col-lg-8.mb-4.mb-lg-0(data-aos="fade-left")
          .p-4.bg-c1
            p.mb-0 Un expediente electrónico parece completo cuando el sistema presenta todas sus carpetas, pero esa apariencia no es una prueba. Las piezas pueden estar almacenadas sin figurar en el índice, existir dos versiones de una misma actuación sin que el historial aclare cuál se presentó, o llevar una imagen de firma sin que nadie haya comprobado la firma. Verificar un expediente electrónico es, por tanto, contrastar lo que el sistema presenta con lo que los registros permiten demostrar.
        .col-lg-4(data-aos="fade-right")
          figure
            img(src="@/assets/curso/temas/intro/img1.png", alt="", style="max-width: 450px").m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5(data-aos="fade-left")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/intro/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p.mb-0 El componente se desarrolla sobre un único caso de práctica, el expediente judicial EJ-047, y tiene dos partes. La primera enseña a revisar el índice, metadatos, historial de versiones, firma, controles de acceso y preservación, y a diferenciar las alertas de una herramienta automatizada de la evidencia documental. La segunda enseña a decidir si el expediente puede transferirse o cerrarse, para lo cual concilia el inventario con los registros del sistema, controla la preparación de las unidades físicas y electrónicas y clasifica el resultado con acciones correctivas trazables.
          br
          br
          | El material incluye conceptos, procedimientos, ejemplos, errores frecuentes y cápsulas de apoyo (importante, tener en cuenta, reflexione). Todos los datos del caso son ficticios. La inteligencia artificial interviene como apoyo para explorar información y se somete siempre a verificación humana, ya que la decisión documental no se delega en el sistema.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
