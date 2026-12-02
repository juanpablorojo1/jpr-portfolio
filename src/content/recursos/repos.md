# REPOS · 5 repos gratis para dejar de pagar suscripciones

Palabra: **REPOS** · Juan Pablo Rojo · repos leídos el 02/12/2026.

Los cinco son gratis y de código abierto. No hace falta saber programar: le pasás el link a Claude Code y te guía para instalarlo. Abajo de cada uno va el pedido para pegarle.

Antes de instalar cualquiera, un pedido que conviene hacer siempre:

> Antes de instalar nada, leé este repo y decime en criollo qué instala en mi compu, qué permisos pide, si manda datos a algún lado y cómo lo desinstalo.

## 1 · PPT Master: de Word o PDF a PowerPoint editable

Le pasás un Word, un PDF, una página web o un Markdown y te arma una presentación de PowerPoint donde cada cosa se puede editar (textos, formas, gráficos), con transiciones y animaciones. Licencia MIT.

**https://github.com/hugohe3/ppt-master**

> Instalá PPT Master desde https://github.com/hugohe3/ppt-master como plugin de Claude Code y después instalá sus dependencias de Python. Cuando esté listo, armá una presentación de 10 láminas con este PDF: [ARCHIVO].

Pide Python 3.10 o más nuevo.

## 2 · Paperclip: una empresa de agentes de IA

Organiza varios agentes (Claude Code, Codex, OpenClaw) como si fueran empleados: cada uno con su rol, sus tareas y un tope de gasto, todo desde un panel. Licencia MIT, sin cuenta.

**https://github.com/paperclipai/paperclip**

> Instalá Paperclip con `npx paperclipai@latest onboard --yes` y explicame paso a paso cómo crear dos agentes con Claude Code, uno que investigue y otro que escriba, con un tope de gasto por mes.

Pide Node.js 24.11 o más nuevo. Ojo: los agentes usan tu cuenta de Claude o tu key de la API, y eso sí se paga. Poné el tope de gasto antes de dejarlos andar solos.

## 3 · build-your-own-x: cómo está hecha cualquier app

La lista de GitHub con más de medio millón de estrellas: tutoriales para rehacer desde cero bases de datos, navegadores, editores, juegos, Git y mucho más. Sirve para que Claude entienda cómo está hecha una herramienta antes de armar la tuya. Es una lista de guías, no un programa: no se instala.

**https://github.com/codecrafters-io/build-your-own-x**

> Leé https://github.com/codecrafters-io/build-your-own-x, buscá la guía que más se parece a [LA APP QUE QUERÉS HACER] y armame un plan para hacer una versión simple, paso a paso.

## 4 · ECC: Claude Code en modo experto

Un paquete para Claude Code con 328 skills y 72 agentes: revisión de código, pruebas, seguridad (revisa permisos, claves y configuraciones) y memoria entre sesiones. Licencia MIT.

**https://github.com/affaan-m/ECC**

Se instala como plugin, dentro de Claude Code:

```
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Instalá una sola vía (el plugin o su instalador guiado `npx ecc-universal@2.2.3 setup`), no las dos. Es mucho: si recién arrancás con Claude Code, probalo en un proyecto aparte.

## 5 · VoiceStudio: lo de ElevenLabs, en tu compu

Clona voces, diseña voces nuevas, dobla videos, dicta y transcribe en 646 idiomas, todo en tu compu. Tiene instalador para Mac, Windows y Linux.

**https://github.com/debpalash/VoiceStudio**

> Mirá https://github.com/debpalash/VoiceStudio y decime qué instalador me sirve para mi compu ([MAC / WINDOWS / LINUX]) y si mi placa de video alcanza.

Antes de usarlo:

- **El modelo de voz que trae por defecto no se puede usar para algo comercial** (licencia CC-BY-NC). Para un trabajo pago, elegí otro motor dentro de la app y revisá su licencia.
- Anda sin placa de video, pero lento: doblar un video largo puede tardar varias veces lo que dura.
- La calidad por defecto todavía no llega a ElevenLabs. Probalo con tu voz antes de cancelar nada.
- Clonar la voz de otra persona sin su permiso no se hace.

Si querés que tu equipo deje de pagar por herramientas que puede reemplazar, escribime.

## Fuentes

- PPT Master: https://github.com/hugohe3/ppt-master (leído el 02/12/2026)
- Paperclip: https://github.com/paperclipai/paperclip (leído el 02/12/2026)
- build-your-own-x: https://github.com/codecrafters-io/build-your-own-x (leído el 02/12/2026)
- ECC: https://github.com/affaan-m/ECC (leído el 02/12/2026)
- VoiceStudio: https://github.com/debpalash/VoiceStudio (leído el 02/12/2026)
