# INSTAGRAM · 13 skills gratis de Claude para tu Instagram

Palabra: **INSTAGRAM** · Juan Pablo Rojo · revisado el 11/12/2026.

Las hizo Jake Schincariol y están en GitHub, gratis y con licencia MIT (podés usarlas y cambiarlas):
https://github.com/Jakeschincariol/instagram-agent-skill

Lo primero que tenés que saber: **no publican nada**. Escriben guiones, captions y planes; vos revisás y subís. No piden tu contraseña ni se conectan a tu cuenta.

## Cómo instalarlas (elegí una)

1. **La más fácil, en Claude.** Pegale esto:
   ```
   https://github.com/Jakeschincariol/instagram-agent-skill
   Instalá esta skill y después confirmá que /ig-reel funciona.
   ```
2. **En Claude Code, a mano:**
   ```
   git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
   cp -r instagram-agent-skill/skills/ig-* ~/.claude/skills/
   ```
3. **Como plugin de Claude Code:**
   ```
   /plugin marketplace add Jakeschincariol/instagram-agent-skill
   /plugin install instagram-agent
   ```

¿No usás Claude Code? Copiá el `SKILL.md` de la que quieras y pegalo al principio de un chat: funciona igual, pero sin las 5 herramientas en Python (que son lo mejor de /ig-reel y /ig-human).

## Antes de usarlas: 10 minutos en tu voz

Todas leen un archivo `voice.md` con tu forma de hablar. Copiá `templates/voice.md` a `~/.claude/instagram/voice.md` y completalo, o mandale a Claude tres reels tuyos y pedile: «armame mi voice.md con estos». El repo está en inglés: si querés todo en castellano, decíselo a Claude y escribí tu voice.md como hablás.

## Las 13, en una línea

| Comando | Qué hace |
| --- | --- |
| /ig-reel | De una idea a un reel: 3 ganchos de 26 fórmulas, con nota, el guion, el texto en pantalla y los tiempos. |
| /ig-viral | Busca lo que funciona en tu nicho y lo ordena por cuánto superó las vistas normales de cada cuenta. Arma tu archivo de ganchos. |
| /ig-caption | El caption, revisado. Te muestra los ~125 caracteres que se ven antes del «más». |
| /ig-carousel | Carruseles: la portada, el texto de cada lámina y los archivos 1080×1350. |
| /ig-story | La secuencia de historias del día y qué sticker usar para qué. |
| /ig-profile | Nota sobre 100 a tu perfil (rúbrica de 12 partes) y lo reescribe empezando por lo que más resta. |
| /ig-plan | La semana: qué publicar, en qué formato, cuándo y 10 cuentas con las que interactuar. |
| /ig-human | Saca las muletillas y los caracteres invisibles que deja la IA, y le pone nota al texto. |
| /ig-comment | Comentarios para posts ajenos, según de qué trata cada post. |
| /ig-reply | Ordena los comentarios de tu post y te escribe las respuestas. |
| /ig-dm | El mensaje que mandás cuando alguien comenta tu palabra, el primer mensaje y los seguimientos. |
| /ig-repurpose | Un video, podcast o newsletter convertido en una semana de reels y carruseles. |
| /ig-audit | Revisa lo que ya publicaste y lo ordena por cuánto superó tus vistas normales y cuánto se compartió. |

## Por dónde arrancar

1. Completá `voice.md`.
2. **/ig-profile**: te dice qué arreglar primero en tu perfil.
3. **/ig-reel** con una idea que tengas pendiente: quedate con el gancho que mejor te salga en voz alta.
4. Cuando tengas el ritmo, **/ig-viral** para elegir temas con números y no a ojo.

## Letra chica

- **No publican ni comentan por vos.** Todo termina en un texto para copiar; lo subís vos. El autor avisa que comentar, seguir o mandar mensajes con automatización del navegador va contra las reglas de Instagram y bloquea cuentas.
- **/ig-viral se usa a mano.** Mira unas diez cuentas y una docena de reels de cada una, con vos manejando tu navegador y a velocidad humana. No lo conviertas en un robot que recorre perfiles: según el autor, eso es lo que hace que Instagram restrinja la cuenta.
- **La nota de los ganchos sirve para descartar los flojos, no para elegir al ganador.** El propio autor lo midió y lo cuenta en el README: entre dos ganchos buenos, la nota acierta apenas más que tirar una moneda. Después manda cómo rinde el reel.
- **Las 5 herramientas en Python** (nota de ganchos, tiempos, caption, humanizador y archivo de virales) necesitan Claude Code y Python en tu compu. Corren en tu máquina y no suben nada.
- **Los números de Instagram cambian.** Si algo del repo no coincide con lo que hace Instagram hoy, vale lo de Instagram.
