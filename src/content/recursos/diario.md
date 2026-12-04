# DIARIO · Tu diario de una página cada mañana

Palabra: **DIARIO** · Juan Pablo Rojo · páginas leídas el 04/12/2026.

La idea: elegís tus fuentes una vez y cada mañana Claude las lee, saca el ruido y te arma una tapa de diario de una sola página, con las 6 a 8 noticias que importan. La leés con el café y en 4 minutos estás al día, sin scrollear.

Lo armás con una **tarea programada de Claude** y un prompt. No hace falta instalar nada.

## Lo que necesitás

- La app de Claude para la compu con **Cowork** y un **plan pago** (las tareas programadas están en todos los planes pagos).
- Una lista de tus fuentes: newsletters con página web, blogs, canales de YouTube, repos de GitHub, secciones de diarios.

## Paso 1 · Tu lista de fuentes

Escribila en un mensaje o en un archivo, una por línea:

```
https://www.anthropic.com/news
https://blog.google/technology/ai/
https://www.youtube.com/@[CANAL]
https://github.com/[USUARIO]/[REPO]/releases
https://www.lanacion.com.ar/economia/
```

## Paso 2 · Crear la tarea

En la app, andá a **Programadas** en la barra de la izquierda, tocá **Nueva tarea** y elegí **Configurar manualmente**. Ponele de nombre «Mi diario», que corra **todos los días** a la hora que quieras, y pegá este prompt:

> Sos el editor de mi diario personal. Cada mañana:
>
> 1. Leé lo publicado en las últimas 24 horas en estas fuentes: [PEGÁ TU LISTA]
> 2. Si dos fuentes cuentan lo mismo, juntalas en una sola nota. Sacá publicidad, notas patrocinadas, resúmenes de resúmenes y actualizaciones menores.
> 3. Elegí las 6 a 8 noticias más importantes para alguien que [A QUÉ TE DEDICÁS Y QUÉ TE INTERESA].
> 4. Armá una tapa de diario de UNA sola página A4: arriba el nombre «Mi diario» con la fecha de hoy, la nota principal con su foto (la imagen que publicó la fuente), y el resto en tres columnas. Cada nota con título, dos o tres líneas y el link de la fuente abajo.
> 5. Guardala como PDF con el nombre diario-AAAA-MM-DD.pdf.
>
> En español, frases cortas, sin opiniones tuyas. Si una fuente no carga, seguí con las demás y anotalo al pie.

Guardá. La primera edición sale al otro día a esa hora; si la querés ver antes, creá una segunda tarea igual con la frecuencia «manual» y corrla para probar.

## Paso 3 · Leerlo cada mañana

La tarea corre en la nube, aunque tu compu esté apagada. A la mañana abrís **Programadas**, entrás a «Mi diario» y en la última ejecución tenés el PDF: lo leés en pantalla o lo mandás a imprimir.

Para que se imprima solo hace falta que la compu esté prendida y la impresora conectada a esa hora. Eso se arma con Claude Code en tu compu y tiene más pasos: si te interesa, escribime.

## Si preferís un proyecto ya armado

**Morning Paper** (https://github.com/dmthepm/morning-paper) es un plugin gratis y de código abierto (licencia MIT) para Claude Code que arma tu diario y lo pasa a PDF con estilo de diario. Pide Python y saber usar la terminal, y la guía de impresión está pensada para Mac:

```
/plugin marketplace add dmthepm/morning-paper
/plugin install morning-paper@morning-paper
```

## Antes de dejarlo andar

- Mirá las primeras 3 ediciones y ajustá el prompt: qué temas sobran, qué fuentes no aportan.
- Cada edición gasta un poco del uso de tu plan.
- Si una noticia te importa, abrí el link y leé la fuente: el resumen puede dejar afuera algo.

## Fuentes

- Ayuda de Claude, tareas programadas en Cowork: https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork (leído el 04/12/2026)
- Morning Paper, repo y README: https://github.com/dmthepm/morning-paper (leído el 04/12/2026)
