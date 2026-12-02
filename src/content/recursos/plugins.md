# PLUGINS · 4 plugins para programar con Claude Code

Palabra: **PLUGINS** · Juan Pablo Rojo · páginas leídas el 02/12/2026.

Cuatro plugins para Claude Code: dos oficiales (Supabase y Vercel), uno de la comunidad (Oh My Claude Code) y el del equipo de Chrome en Google. Los cuatro son gratis; lo que pagás, si pagás, es el servicio que hay atrás (tu plan de Supabase o de Vercel).

Los comandos que empiezan con `/` se escriben dentro de Claude Code. Los que empiezan con `claude` van en la terminal.

## 1 · Supabase (oficial)

Conecta a Claude con tu base de datos de Supabase: busca datos, crea y cambia tablas, sin que abras el panel.

```
/plugin marketplace add anthropics/claude-plugins-official
/plugin install supabase@claude-plugins-official
/reload-plugins
```

Ojo: con acceso a la base, Claude puede borrar datos. Probalo primero en un proyecto de prueba, no en el que usan tus clientes.

## 2 · Vercel (oficial)

Le decís «publicá mi app» y la sube a Vercel con un link en vivo, sin salir de la terminal. También revisa los registros cuando algo falla.

```
/plugin install vercel@claude-plugins-official
```

Si Claude Code no lo encuentra, actualizá la lista con `/plugin marketplace update claude-plugins-official`.

## 3 · Oh My Claude Code

Convierte a Claude en un equipo de 19 agentes especializados que planean, arman, prueban y corrigen tu código. Es gratis y de código abierto (licencia MIT).

Escribí estos dos de a uno (si los pegás juntos, falla):

```
/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode
/plugin install oh-my-claudecode
```

Después corré `/omc-setup`. Para el modo equipo: `/team 3:executor "arreglá todos los errores de TypeScript"`. El modo equipo usa una función experimental de Claude Code que hay que activar (el README explica cómo) y gasta bastante más uso, porque son varios agentes a la vez.

## 4 · Chrome DevTools MCP (del equipo de Chrome)

Le da a Claude ojos en un Chrome de verdad: lee los errores de la consola, revisa cada pedido que hace la página, saca capturas y mide qué la pone lenta. Así deja de programar a ciegas. Gratis, licencia Apache 2.0.

```
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```

Necesitás Node.js (versión LTS) y Chrome actualizado.

Un pedido para probarlo: «Abrí mi página en localhost:3000, fijate si hay errores en la consola y decime qué la hace cargar lento».

## Por dónde arrancar

Si recién empezás, arrancá por el 4: sirve en cualquier proyecto web y no toca nada tuyo. Supabase y Vercel, cuando ya tengas cuenta en esos servicios.

Si querés que tu equipo programe así con Claude, escribime.

## Fuentes

- Supabase, plugins para herramientas de IA: https://supabase.com/docs/guides/ai-tools/plugins (leído el 02/12/2026)
- Vercel, plugin para agentes de código: https://vercel.com/docs/agent-resources/vercel-plugin (leído el 02/12/2026)
- Directorio de plugins de Claude, Vercel: https://claude.com/marketplace/plugins/vercel (leído el 02/12/2026)
- Repo de Oh My Claude Code: https://github.com/Yeachan-Heo/oh-my-claudecode (leído el 02/12/2026)
- Repo de Chrome DevTools MCP: https://github.com/ChromeDevTools/chrome-devtools-mcp (leído el 02/12/2026)
