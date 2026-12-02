# CONECTOR · Los 5 conectores que más le suman a Claude

Palabra: **CONECTOR** · Juan Pablo Rojo · páginas oficiales leídas el 30/11/2026.

Un conector (o MCP) es un enchufe: le da a Claude una herramienta nueva, como buscar en internet o manejar el navegador. Acá están los cinco del video, para qué sirve cada uno, cuánto cuesta y cómo se suma. Al final, el prompt para que Claude Code te los deje instalados.

## Antes de arrancar

- **En claude.ai y en la app de escritorio** los conectores se suman en **Customize > Connectors**. Algunos están en el directorio (los buscás y tocás conectar); otros se suman como «conector personalizado» pegando una dirección. En el plan gratis de Claude podés tener **un solo** conector personalizado.
- **Playwright no anda en claude.ai**: corre en tu compu, así que va en Claude Code o en Claude Desktop.
- Cada servicio tiene su cuenta y sus límites. Abajo te dejo cuánto da gratis cada uno.

## 1. Perplexity · buscar a fondo y al día

Le suma a Claude el buscador de Perplexity: búsqueda, investigación con fuentes y lectura de páginas.

- **Cómo:** Customize > Connectors > **+ Add** > **Add custom connector**. Nombre `Perplexity`, URL `https://api.perplexity.ai/mcp`. Después iniciás sesión.
- **Ojo con el costo:** usa la API de Perplexity, que se cobra aparte de tu suscripción. Tenés que ser admin de una organización de API con forma de pago; cada búsqueda se cobra a precio de API.

## 2. Firecrawl · leer cualquier página web

Claude lee sitios enteros, busca en la web y saca datos ordenados. Tiene un formato «branding» que saca colores, letras y logo de una página: con eso arma tu kit de marca o compara el de tu competencia.

- **Cómo:** está en el directorio. Customize > Connectors, buscá **Firecrawl** y conectá tu cuenta.
- **Costo:** plan gratis con 1.000 créditos por mes, sin tarjeta. El primero pago, 19 USD por mes.

## 3. PostHog · ver dónde se te van los clientes

Claude consulta las estadísticas de tu web en PostHog: en qué paso abandonan, qué páginas funcionan, y te arma los gráficos.

- **Cómo:** está en el directorio. Customize > Connectors, buscá **PostHog** y entrá con tu cuenta. En Claude Code o Claude Desktop también podés correr `npx @posthog/wizard mcp add`.
- **Ojo:** Claude solo ve lo que PostHog ya midió. Primero tenés que tener PostHog instalado en tu web, si no, no hay datos. Conectar es gratis; algunas funciones con IA de PostHog se cobran aparte.

## 4. Playwright · manos para Claude en el navegador

Abre un navegador y lo maneja como vos: clics, formularios, capturas. Sirve para páginas que no tienen conexión con IA. Es de Microsoft, gratis y de código abierto.

- **Claude Code:** `claude mcp add playwright npx @playwright/mcp@latest`
- **Claude Desktop:** se agrega en el archivo de configuración (`claude_desktop_config.json`) con el comando `npx @playwright/mcp@latest`.
- **Necesitás** Node.js 20 o más nuevo instalado.
- **Ojo:** lo que hace en una página, lo hace de verdad. No le des sitios donde un clic de más te cueste plata.

## 5. Composio · muchas apps con un solo conector

Con un solo conector, Claude entra a más de 1.500 apps: Gmail, Google Calendar, Notion, Google Drive, Slack y más. Cada app la autorizás la primera vez que Claude la necesita.

- **Cómo:** Customize > Connectors > **+ Add** > **Add custom connector**. Nombre `Composio`, URL `https://connect.composio.dev/mcp`, y autorizás en el navegador.
- **Costo:** plan gratis con 10.000 llamadas por mes, sin tarjeta.
- **Ojo:** muchas de esas apps (Gmail, Drive, Calendar) ya tienen su conector oficial en Claude. Si usás dos o tres, quizás no necesites Composio.

## El prompt para Claude Code

Pegalo en Claude Code. Te va a pedir permiso antes de cada comando: leelo y aprobá.

```
Quiero sumar estos 5 servidores MCP a Claude Code, para todos mis proyectos (--scope user).
Antes de cada comando, decime qué vas a hacer.

1. Perplexity: claude mcp add --scope user --transport http perplexity https://api.perplexity.ai/mcp
2. Firecrawl: claude mcp add --scope user --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp-oauth
3. PostHog: claude mcp add --scope user --transport http posthog https://mcp.posthog.com/mcp
4. Playwright: claude mcp add --scope user playwright npx @playwright/mcp@latest
   (antes fijate que tenga Node.js 20 o más nuevo; si no, decime cómo instalarlo)
5. Composio: claude mcp add --scope user --transport http composio https://connect.composio.dev/mcp
   --header "x-consumer-api-key: MI_CLAVE" (pedime la clave antes; no la inventes)

Al final corré «claude mcp list» y decime cuáles quedaron. Recordame que tengo que escribir /mcp
y entrar con mi cuenta en los que piden iniciar sesión.
```

La clave de Composio la sacás de su panel, en la configuración de clientes de IA. Después escribí `/mcp` en Claude Code y entrá con tu cuenta en Perplexity, Firecrawl y PostHog.

Si lo querés armar para tu equipo y no sabés por dónde arrancar, escribime.

## Fuentes

- Perplexity, servidor MCP: https://docs.perplexity.ai/guides/mcp-server (leído el 30/11/2026)
- Firecrawl, servidor MCP: https://docs.firecrawl.dev/mcp-server, formato branding: https://docs.firecrawl.dev/features/scrape y precios: https://www.firecrawl.dev/pricing (leídos el 30/11/2026)
- PostHog, MCP: https://posthog.com/docs/model-context-protocol (leído el 30/11/2026)
- Playwright MCP de Microsoft: https://github.com/microsoft/playwright-mcp (leído el 30/11/2026)
- Composio Connect: https://docs.composio.dev/docs/composio-connect y precios: https://composio.dev/pricing (leídos el 30/11/2026)
- Ayuda de Claude, conectores personalizados: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp (leído el 30/11/2026)
