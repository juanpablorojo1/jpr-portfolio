# SKILL · La skill para hacer videos animados con Claude

Palabra: **SKILL** · Juan Pablo Rojo · páginas leídas el 04/12/2026.

Es la skill **faceless-explainer** de **HyperFrames**, el proyecto de código abierto de HeyGen para hacer videos con IA. Le pasás un tema, unas notas o un guion, y Claude arma las escenas animadas (textos, gráficos, diagramas), le pone la voz, la música y los subtítulos, y te devuelve un solo MP4. No graba nada ni usa tu cara: todo lo dibuja.

## El link

**https://github.com/heygen-com/hyperframes**

Es gratis y de código abierto (licencia Apache 2.0).

## Lo que tenés que saber antes

- **Las animaciones y el render son gratis**: corren en tu compu.
- **La voz es lo que puede costar.** Tenés dos caminos: una voz gratis que corre en tu compu (Kokoro, en inglés suena muy bien y en español es más básica) o las voces de HeyGen, que piden iniciar sesión y las mejores vienen con el plan Pro de HyperFrames, que es pago.
- **Hace falta Claude Code** para la versión completa, porque el video se arma y se renderiza en tu compu. Si solo tenés la app de Claude, mirá el atajo de más abajo.
- Te pide **Node.js 22 o más nuevo** y **FFmpeg** instalados.

## Cómo se instala en Claude Code

En una terminal:

```
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Si preferís sumar solo las skills, también sirve `npx skills add heygen-com/hyperframes` (en la lista, elegí las skills principales y faceless-explainer).

## Cómo se usa

1. Abrí Claude Code en una carpeta vacía para tus videos.
2. Pegale esto, con tu tema o tu guion:

> Usá la skill faceless-explainer para hacer un video vertical de 60 segundos, estilo documental, sobre [TU TEMA]. Narración en español rioplatense, tono de documental, frases cortas. Antes de armar nada, mostrame el guion y el plan de escenas y esperá mi OK.

Si ya tenés el guion escrito, agregá: «Usá este guion tal cual, sin cambiarle palabras:» y pegalo abajo.

3. Claude te va a mostrar si la voz sale de HeyGen o de tu compu. Elegí y seguí.
4. Revisá el guion y las escenas que te propone, corregí lo que quieras y dale el OK.
5. Al final te deja el video en `renders/video.mp4`.

Para cambiar algo, pedíselo en el chat: «la escena 3 más lenta», «el título más grande», «otra música».

## El atajo si usás la app de Claude

HyperFrames también tiene un conector, **HyperFrames by HeyGen**, en el directorio de conectores de Claude (está en beta). Lo sumás desde la sección de conectores de la app y le pedís el video en el chat, sin instalar nada. Las mismas reglas de la voz aplican.

## Antes de publicar

- Mirá el video entero y chequeá cada dato que dice: si Claude no te pasó la fuente, pedísela.
- Si usás música o imágenes que no generó la herramienta, fijate que tengan licencia para redes.

Si lo querés armar para tu negocio y no sabés por dónde arrancar, escribime.

## Fuentes

- Repo y README de HyperFrames: https://github.com/heygen-com/hyperframes (leído el 04/12/2026)
- Documentación de HyperFrames: https://hyperframes.heygen.com/introduction
- La skill faceless-explainer: https://skills.sh/heygen-com/hyperframes/faceless-explainer
