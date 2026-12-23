<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión de la revisión del expediente electrónico, los metadatos y la trazabilidad, la firma y la integridad, la conciliación del inventario y la decisión de transferencia y cierre documental.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Qué es un documento digitalizado?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La imagen electrónica de un documento que nació en papel.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Un documento que nació en formato electrónico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un documento con firma digital.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un mensaje de datos enviado por correo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto:
            'Lo sentimos, su respuesta no es la correcta. <em>Board</em> del <em>software</em> EAGLE.',
        },
        {
          id: 2,
          texto:
            '¿Qué artículo de la Ley 594 de 2000 reconoce a las reproducciones el valor del original cuando se garantizan su autenticidad e integridad?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Artículo 19.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Artículo 23.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Artículo 22.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Artículo 24.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Qué permite verificar el índice electrónico firmado?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que nada se agregó ni se retiró sin dejar rastro.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Quién redactó cada documento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el contenido de cada documento es verdadero.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La validez de las firmas digitales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            'En el procedimiento de correspondencia, ¿qué se hace con los archivos no emparejados?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se anotan en un sentido y en otro, sin corregir.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Se eliminan.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Se agregan al índice de inmediato.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Se renombran.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué es un expediente híbrido?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Uno que combina piezas en papel y piezas electrónicas del mismo trámite.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Uno que pertenece a dos procesos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Uno sin índice electrónico.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Uno digitalizado en dos resoluciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué registra una pista de auditoría de un SGDEA?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Las acciones sobre documentos, con usuario, fecha y hora.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Solo el nombre de los archivos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Las opiniones de los usuarios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Únicamente los accesos externos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué datos debe tener la constancia que se solicita al administrador del sistema?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El responsable, el evento y el momento.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El nombre del archivo y su tamaño.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La versión del SGDEA y su proveedor.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La TRD y el código de serie.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Por qué no se debe deducir la secuencia de versiones por el nombre del archivo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Porque se puede acreditar como original una copia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Porque el nombre siempre es correcto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Porque el nombre lo genera el sistema.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Porque la ley lo prohíbe.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué permite comprobar una imagen de firma insertada en un documento?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nada por sí sola.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La identidad del firmante.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el documento no fue modificado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La fecha de firma.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué norma reglamentó el artículo 7 de la Ley 527 de 1999 sobre la firma electrónica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Decreto 2364 de 2012.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Ley 1581 de 2012.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Acuerdo 001 de 2024.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Ley 1712 de 2014.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            'Cuando un informe dice que una firma fue verificada, ¿qué tres cosas pide el especialista?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El método, el resultado y el responsable.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El nombre, el cargo y la firma del revisor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La herramienta, el proveedor y la licencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La fecha, el expediente y el despacho.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Qué significa que un control esté «no acreditado»?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que es un control sin evidencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Que el control falló.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el expediente debe eliminarse.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que la herramienta lo marcó como error.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Una herramienta marca dos archivos como duplicados por similitud. ¿Qué se hace?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Se comparan huellas e historial y no se depura sin evidencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Se elimina el más reciente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Se elimina el más antiguo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Se fusionan en un solo archivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            'Según la Ley 594 de 2000, ¿qué archivo recibe los documentos de conservación permanente?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El archivo histórico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El archivo de gestión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El archivo central.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El archivo de oficina.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué formato inventaría los documentos para su control en una transferencia?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El FUID.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La TRD.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La TVD.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El CCD.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
