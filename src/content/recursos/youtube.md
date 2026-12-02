# YOUTUBE · Once skills de Claude para llevar tu canal

Palabra: **YOUTUBE** · Juan Pablo Rojo · repo leído el 30/11/2026.

La **YouTube agent skill** son once skills de Claude para el trabajo de un canal: guiones, títulos y miniaturas, comentarios, plan de la semana y qué está funcionando en tu rubro. Es gratis, de código abierto (licencia MIT), no pide cuenta ni API key. La armó Jake Schincariol, el mismo de la Founder Skill.

Una aclaración honesta: **escribe y analiza, no publica.** Vos subís el video. Tampoco dibuja la miniatura ni corta el video: te dice qué hacer y vos (o tu editor) lo hacés.

## El link

**https://github.com/Jakeschincariol/youtube-agent-skill**

## Cómo se instala

La forma fácil: pegale esto a Claude.

```
https://github.com/Jakeschincariol/youtube-agent-skill

Instalá esta skill y confirmá que /yt-script funciona.
```

En Claude Code también se instala como plugin:

```
/plugin marketplace add Jakeschincariol/youtube-agent-skill
/plugin install youtube-agent@youtube-agent-skill
```

Las herramientas usan Python 3 (no hay que instalar nada más).

## El paso que no te podés saltear: tu voz

Todas las skills leen un archivo `voice.md` con cómo hablás. Copiá la plantilla del repo (`templates/voice.md`) a `~/.claude/youtube/voice.md` y completala, o mandale a Claude tres videos tuyos y pedile: «escribí mi voice.md a partir de estos». Diez minutos acá cambian todo lo demás.

## Las once

- `/yt-script`: de una idea a un guion. Te propone cinco ganchos con 21 fórmulas, les pone nota, y escribe el guion hablado.
- `/yt-package`: título y miniatura como un par, y te marca si se cortan, se repiten o son vagos.
- `/yt-edit`: de la transcripción a una lista de cortes: silencios, muletillas y tomas repetidas, con el minuto exacto.
- `/yt-comment`: ordena los comentarios en cuatro grupos, te propone respuestas con tu voz y cuál fijar.
- `/yt-plan`: una semana que entra en las horas que tenés: un video fuerte, uno liviano y tres Shorts.
- `/yt-viral`: busca qué videos de tu rubro rindieron mucho más que el promedio de su propio canal.
- `/yt-retention`: lee el archivo de retención que bajás de YouTube Studio y te dice en qué segundo se fue la gente y por qué.
- `/yt-shorts`: encuentra los Shorts que ya hay dentro de un video largo.
- `/yt-seo`: descripción, las etiquetas que valen la pena y las búsquedas que tendría que ganar.
- `/yt-chapters`: capítulos a partir de la transcripción, con las reglas de YouTube.
- `/yt-audit`: revisa el canal entero y te deja UN arreglo, no veinte.

## Para una empresa

No hace falta ser youtuber. Si tenés un canal con videos de producto o tutoriales, empezá por `/yt-plan` (qué publicar con el tiempo que tenés) y `/yt-package` (que el título y la miniatura se entiendan). Los números de las skills son guías, no promesas: el propio autor aclara que la nota del gancho no predice las vistas.

Si lo querés armar para tu negocio y no sabés por dónde arrancar, escribime.

## Fuentes

- Repo y README de la YouTube agent skill: https://github.com/Jakeschincariol/youtube-agent-skill (leído el 30/11/2026)
