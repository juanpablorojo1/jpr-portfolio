# CLASE · Tu agente de IA en WhatsApp, por la vía oficial

Palabra: **CLASE** · Juan Pablo Rojo · documentación de Meta leída el 30/11/2026.

Un agente de WhatsApp tiene tres piezas. Si entendés cuáles son, sabés qué te falta:

1. **El número en la API oficial** (la Cloud API de Meta). Es lo que hace que tu WhatsApp pueda recibir y mandar mensajes desde un programa, por la vía que Meta permite.
2. **El webhook.** Es la dirección a la que WhatsApp te manda cada mensaje que entra.
3. **El agente.** Es el programa que vive en esa dirección: lee el mensaje, le pregunta a Claude con tu información (precios, horarios, stock) y contesta.

Meta tiene un servidor MCP oficial, en beta, que te ayuda con las piezas 1 y 2 hablando con Claude. La pieza 3 la armás vos (o con Claude Code).

## 1. Antes de arrancar

- [ ] Una cuenta de Meta que sea admin de tu negocio en el portfolio comercial.
- [ ] Un número para usar. Si es el que ya usás en la app de WhatsApp, leé antes la guía de Meta para sumar un número de la app Business: no lo registres sin saber qué pasa con tus chats.
- [ ] Un método de pago en la cuenta de WhatsApp, para los mensajes que se cobran.
- [ ] La lista de las 10 preguntas que más te hacen, con su respuesta correcta y de dónde sale (lista de precios, planilla de stock, horarios). Sin esto, el agente inventa.

## 2. El número en la Cloud API (pasos de Meta)

1. En **developers.facebook.com**, creá una app con el caso de uso de WhatsApp y elegí tu portfolio comercial.
2. Tocá **Start using the API**. Meta te da un número de prueba: mandate un mensaje de prueba a tu celular.
3. Creá un **token permanente**: en la configuración del negocio, creá un usuario del sistema, asignale la app y la cuenta de WhatsApp, y generá el token con los permisos `business_management`, `whatsapp_business_messaging` y `whatsapp_business_management`. Guardalo como una contraseña.
4. Cuando funcione con el número de prueba, sumá tu número real.

**El atajo con Claude:** el MCP de Meta («WhatsApp Business Tools») tiene herramientas para agregar el número, mandar y verificar el código, registrarlo, configurar el webhook, crear plantillas y mandar mensajes. Está en beta y Meta lo habilita de a poco. La guía con los pedidos para copiar está en mi recurso **GUIA**: https://www.juanpablorojo.info/es/recursos/guia

## 3. El webhook

En el panel de tu app: **WhatsApp > Configuration**.

1. Pegá la dirección (URL) de tu agente y un token de verificación (una palabra que inventás vos y que tu agente también conoce).
2. Suscribite al campo **messages**: es el que trae los mensajes de tus clientes.
3. Pasá la app a modo **Live**: en modo desarrollo, algunos avisos no llegan.
4. Desde la misma pantalla podés mandar un mensaje de prueba a tu webhook.

## 4. El agente

Lo podés armar con una herramienta de automatización o con código. Con Claude Code, pegá esto:

```
Quiero un agente de WhatsApp para mi negocio [RUBRO] con la Cloud API oficial de Meta.
Armalo paso a paso y explicame cada parte antes de escribirla.

1. Un servidor chico con una dirección para el webhook:
   - Que responda la verificación de Meta (hub.mode, hub.verify_token, hub.challenge) con el token [MI TOKEN].
   - Que reciba los mensajes del campo «messages» y conteste 200 enseguida.
   - Que no conteste dos veces el mismo mensaje (Meta reintenta si no recibe 200).
2. Para cada mensaje de texto, que le pregunte a Claude con un system prompt que use SOLO
   la información del archivo conocimiento.md (te lo paso yo).
   Si la respuesta no está ahí, que diga que lo deriva a una persona.
3. Que conteste por la Cloud API (endpoint /messages) con el token permanente,
   leído de una variable de entorno, nunca escrito en el código.
4. Que guarde cada conversación en un archivo para que yo la revise.
Antes de publicarlo, probalo con el número de prueba de Meta y mostrame 10 conversaciones.
```

## 5. La letra chica (de Meta)

- **Ventana de 24 horas.** Podés contestar con texto libre hasta 24 horas después del último mensaje del cliente. Fuera de esa ventana, solo plantillas aprobadas por Meta.
- **El MCP de Meta está en beta.** Las herramientas pueden cambiar.
- **Tu agente actúa en tu nombre.** Dale solo la información que puede decir y una salida clara para pasar a una persona.

Si querés armar el agente de tu negocio con tu equipo, escribime.

## Fuentes

- Meta, primeros pasos con la Cloud API: https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started (leído el 30/11/2026)
- Meta, webhooks de WhatsApp: https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview (leído el 30/11/2026)
- Meta, servidor MCP WhatsApp Business Tools: https://developers.facebook.com/documentation/mcp/whatsapp-business-tools-mcp (leído el 30/11/2026)
