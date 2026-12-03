# DISEÑO · Las 3 cosas para que Claude diseñe webs que no parezcan hechas por una IA

Palabra: **DISEÑO** · Juan Pablo Rojo · links revisados el 24/11/2026.

Las webs que arma Claude «de fábrica» se parecen todas: el mismo violeta, las mismas tarjetas, el mismo botón. No es culpa de Claude: nadie le enseñó a diseñar. Con estas tres cosas cambia.

## 1. Reglas: las skills de Emil Kowalski e Impeccable

**Emil Kowalski** (diseñador de interfaces, creador del curso animations.dev) publicó sus skills: le enseñan a Claude a animar bien, con buenas curvas, buenos tiempos y qué conviene mover y qué no.
- Repo: **https://github.com/emilkowalski/skills**
- Se instala con: `npx skills add emilkowalski/skills`

**Impeccable** (de Paul Bakaus) le da reglas de tipografía, espacios, color y jerarquía, y trae comandos para revisar y pulir un diseño.
- Repo: **https://github.com/pbakaus/impeccable**
- Se instala con: `npx skills add pbakaus/impeccable`

## 2. Criterio: Taste

**Taste Skill** le enseña criterio visual a partir de webs buenas de referencia (estudiaron cientos de sitios premiados), para que no repita lo genérico. Sirve sobre todo para landings, portfolios y rediseños.
- Repo: **https://github.com/Leonxlnx/taste-skill**
- Se instala con: `npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend`

## 3. Ojos: Figma MCP y Playwright

**Figma MCP** (el oficial de Figma) deja que Claude lea tus diseños de Figma y trabaje directo sobre ellos.
- Guía: **https://developers.figma.com/docs/figma-mcp-server/remote-server-installation**
- En la terminal: `claude mcp add --transport http figma https://mcp.figma.com/mcp` y después `claude mcp login figma` para darle acceso a tu cuenta.

**Playwright MCP** (de Microsoft) le da a Claude un navegador: abre tu web, hace clic, llena formularios y se fija si algo se rompe, como si fuera un usuario.
- Guía: **https://playwright.dev/mcp/clients/claude-code**
- En la terminal: `claude mcp add playwright npx @playwright/mcp@latest`

## Cómo usarlo

1. Instalá lo de arriba (necesitás Claude Code y Node.js 18 o más nuevo para los `npx`).
2. Abrí Claude Code en la carpeta de tu proyecto y describile la web que querés: para quién es, qué tiene que transmitir y una o dos webs que te gusten.
3. Pedile que la diseñe con esas skills y que al final la pruebe con Playwright.

Si lo querés armar para tu negocio y no sabés por dónde arrancar, escribime.

## Fuentes

- Skills de Emil Kowalski: https://github.com/emilkowalski/skills · https://emilkowal.ski/skill
- Impeccable: https://github.com/pbakaus/impeccable
- Taste Skill: https://github.com/Leonxlnx/taste-skill
- Figma MCP: https://developers.figma.com/docs/figma-mcp-server/remote-server-installation
- Playwright MCP: https://playwright.dev/mcp/clients/claude-code
