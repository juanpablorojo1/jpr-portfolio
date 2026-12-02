# ANUNCIOS · Claude maneja tus anuncios de Meta desde WhatsApp

Palabra: **ANUNCIOS** · Juan Pablo Rojo · documentación leída el 02/12/2026.

La idea: le escribís por WhatsApp «¿cómo vienen las campañas?» o «pausá lo que gastó sin vender» y Claude lo hace en tu cuenta publicitaria. Se arma con dos piezas:

- **OpenClaw**: un programa gratis y de código abierto (licencia MIT) que corre en tu compu y conecta a Claude con tu WhatsApp.
- **El servidor MCP de anuncios de Meta**: el conector oficial de Meta para que un agente de IA lea y maneje campañas. Dirección: `https://mcp.facebook.com/ads`.

Antes de arrancar, lo importante:

- **Le estás dando acceso a tu plata.** Con permiso de gestión, Claude puede crear, pausar y cambiar presupuestos. Empezá solo con permiso de lectura y, cuando le tengas confianza, sumá el de gestión. Probalo con un presupuesto chico.
- **Usá un número de WhatsApp aparte.** OpenClaw se conecta como WhatsApp Web, y la propia documentación recomienda un número dedicado y que solo te conteste a vos.
- **Claude no es gratis acá.** OpenClaw usa tu key de la API de Anthropic (se paga por uso) o tu sesión de Claude Code.

## Paso 1 · Instalá OpenClaw

En una terminal:

- Mac o Linux: `curl -fsSL https://openclaw.ai/install.sh | bash`
- Windows (PowerShell): `iwr -useb https://openclaw.ai/install.ps1 | iex`

El instalador abre un asistente. Cuando te pregunte el modelo, elegí Claude.

## Paso 2 · Sacá el código de acceso de Meta

1. Entrá a **developers.facebook.com/apps**, creá una app (o abrí una que ya tengas) y sumale el caso de uso **«Create & manage ads with ads MCP server»**.
2. En el **Graph API Explorer**, elegí esa app y generá un token de usuario con los permisos `ads_mcp_management` y `ads_read` (para arrancar solo mirando). Más adelante sumás `ads_management` para que pueda cambiar cosas.
3. Copiá el token. Es como una contraseña de tu cuenta publicitaria: no lo pegues en ningún chat ni lo compartas.

Ojo: los tokens de usuario vencen. Si un día deja de andar, generá uno nuevo.

## Paso 3 · Conectá Meta a OpenClaw

Guardá el token en una variable de entorno llamada `META_ADS_TOKEN` y sumá el servidor de Meta:

```
openclaw mcp set meta-ads '{"url":"https://mcp.facebook.com/ads","transport":"streamable-http","headers":{"Authorization":"Bearer ${META_ADS_TOKEN}"}}'
openclaw mcp doctor meta-ads --probe
```

El segundo comando prueba que la conexión ande.

## Paso 4 · Escaneá el QR de WhatsApp

```
openclaw channels login --channel whatsapp
```

Te aparece un QR: lo escaneás desde WhatsApp en el celular, en **Dispositivos vinculados**, igual que WhatsApp Web. Después arrancás OpenClaw con `openclaw gateway`.

En la configuración de WhatsApp dejá `dmPolicy` en `allowlist` con tu número en `allowFrom`, así solo te responde a vos.

## Qué le podés escribir

Arrancá mirando, sin cambiar nada:

> Decime cómo vinieron mis campañas activas en los últimos 7 días: gasto, resultados y costo por resultado. No cambies nada.

Cuando ya le tengas confianza:

> ¿Qué anuncios gastaron más de [MONTO] sin ninguna venta en los últimos 7 días? Pasame la lista y esperá mi «dale» antes de pausarlos.

> Mové [MONTO] del conjunto [NOMBRE] al conjunto [NOMBRE]. Antes de hacerlo, mostrame cómo queda cada presupuesto.

> Subí este anuncio en la campaña [NOMBRE], pausado, para que lo revise en el Administrador de anuncios.

Una regla que conviene darle desde el primer mensaje: «Antes de crear, pausar o cambiar un presupuesto, mostrame qué vas a hacer y esperá mi OK».

Si querés armarlo para tu negocio y no sabés por dónde arrancar, escribime.

## Fuentes

- Meta, servidor MCP de anuncios, cómo empezar: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started (leído el 02/12/2026)
- OpenClaw, instalación: https://docs.openclaw.ai/start/getting-started (leído el 02/12/2026)
- OpenClaw, canal de WhatsApp: https://docs.openclaw.ai/channels/whatsapp (leído el 02/12/2026)
- OpenClaw, servidores MCP: https://docs.openclaw.ai/cli/mcp/transports (leído el 02/12/2026)
- Repo de OpenClaw (licencia MIT): https://github.com/openclaw/openclaw (leído el 02/12/2026)
