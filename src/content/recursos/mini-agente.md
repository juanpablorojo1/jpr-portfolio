# AGENTE · El mini agente que vive en tu compu

Palabra: **AGENTE** (en el reel «Un mini agente que trabaja en tu compu») · Juan Pablo Rojo · repo leído el 04/12/2026.

Se llama **Coucou** y su personaje es **Mochi**. Vive arriba de tu pantalla (en la muesca de la Mac) y te avisa lo que hacen tus agentes de IA, como Claude Code, Cursor o Codex. Es gratis y de código abierto (licencia MIT) y usa tu plan de Claude.

## El link

**https://github.com/Louis-CFM/coucou**

## Lo que hace el del video

1. **Te avisa cuando Claude termina**: Mochi salta y suena. También te muestra qué archivos cambió.
2. **Aceptás comandos desde ahí**: cuando Claude Code te pide permiso, tocás Permitir, Negar o Siempre sin volver a la terminal. Si te hace una pregunta, elegís la respuesta ahí mismo.
3. **Ve lo que estás viendo**: arrastrás a Mochi arriba de cualquier ventana (una web, una planilla, una app) y esa ventana le llega a Claude para que le preguntes lo que quieras. Esto, por ahora, **solo en Mac**.
4. **Preguntas sobre archivos**: soltás un archivo arriba y le preguntás sobre él. En Windows y Linux, al soltarlo te suma la ruta del archivo al pedido.
5. **Avisos de tus apps**: se conecta con GitHub, Notion, Stripe, Vercel, n8n, Cal.com y tu mail (Apple Mail en Mac, Outlook en Windows).
6. **En el celular**: aprobás desde el iPhone (beta) o desde Android.

## Cómo se instala

La forma del video: copiá el link del repo, pegáselo a Claude Code y pedile:

> Instalá Coucou desde https://github.com/Louis-CFM/coucou en esta compu. Antes de instalar, decime qué vas a bajar y qué permisos va a pedir, y esperá mi OK.

O a mano:

- **Mac** (macOS 15 o más nuevo): `brew tap louis-cfm/coucou https://github.com/Louis-CFM/coucou` y después `brew install --cask coucou`. Sin Homebrew, bajá `Coucou.zip` de la página de versiones (https://github.com/Louis-CFM/coucou/releases) y movelo a Aplicaciones.
- **Windows 10/11:** bajá el instalador de la misma página. La primera vez Windows avisa «Windows protegió tu PC» porque el instalador no está firmado: tocá «Más información» y «Ejecutar de todas formas».
- **Linux:** hay AppImage, deb y rpm en la misma página.

Después abrí Claude Code como siempre: Coucou lo detecta solo. La primera vez te pide algunos permisos del sistema: leelos antes de aceptar.

## Cómo dejarlo a tu gusto

- **Integraciones:** sumás las apps que querés ver (GitHub, Notion, Stripe…). Usan tus claves y quedan guardadas en tu compu.
- **Chat:** podés chatear con Claude desde ahí o elegir otro modelo, incluso uno local.
- **Dictado:** en Mac mantenés una tecla, hablás y lo escribe donde estés.

## Antes de instalarlo

- Aprobá con el mismo cuidado que en la terminal: Coucou te muestra lo que el agente quiere hacer, pero la decisión es tuya.
- Lo gratis es la app en tu compu. Hay un servicio aparte, Coucou Cloud, que es pago y no hace falta para nada de lo de arriba.

Si lo querés armar para tu equipo y no sabés por dónde arrancar, escribime.

## Fuentes

- Repo y README de Coucou: https://github.com/Louis-CFM/coucou (leído el 04/12/2026)
- Versiones e instaladores: https://github.com/Louis-CFM/coucou/releases
