# CLAUDE / IA · El agente que te arma y publica un video por día

Palabras: **CLAUDE** e **IA** (en los reels del agente de videos) · Juan Pablo Rojo · páginas leídas el 02/12/2026.

Son tres piezas que se enchufan en Claude Code:

1. **Una skill** que le enseña a Claude a hacer videos con gráficos, animaciones y textos en pantalla, sin grabar ni editar: la de **Remotion**.
2. **Un conector** que publica en Instagram, TikTok y YouTube y lee las métricas de cada video: **Blotato**.
3. **El prompt** que une todo: estudia tu cuenta y tu rubro, escribe los guiones, arma los videos de la semana y, cuando decís «dale», los programa uno por día.

Antes de arrancar, lo que tenés que saber:

- **Hace falta Claude Code**, no alcanza con la app de Claude: los videos se arman y se renderizan en tu compu.
- **Remotion es gratis** para personas y empresas de hasta 3 personas. Si son más, lleva licencia paga.
- **Blotato es pago.** El plan más barato sale 29 USD por mes, y la prueba gratis no incluye la conexión con Claude.
- **Vos aprobás todo.** El prompt está armado para que Claude no publique nada sin tu «dale». Publicar mucho de golpe con herramientas automáticas puede hacer que una red te limite la cuenta: arrancá con uno por día y mirá cómo responde.

## Pieza 1 · La skill de Remotion

Necesitás Node.js instalado. En una terminal:

```
npx skills add remotion-dev/skills
```

Yo armo mis reels animados con Claude Code y Remotion: si querés el paso a paso de cómo pedirle el personaje y las escenas, comentá MOTION.

## Pieza 2 · El conector de Blotato

1. Creá tu cuenta en **blotato.com**, elegí un plan y conectá tu Instagram, TikTok y YouTube desde su panel.
2. En una terminal, sumalo a Claude Code:

```
claude mcp add --transport http Blotato https://mcp.blotato.com/mcp
```

3. Abrí Claude Code, escribí `/mcp`, elegí Blotato e iniciá sesión.

Para probar que anda: «Con Blotato, listame mis cuentas conectadas».

## Pieza 3 · El prompt

Pegalo en Claude Code, dentro de una carpeta nueva para tus videos, y completá lo que está entre corchetes:

> Sos mi productor de contenido. Mi negocio es [QUÉ HACÉS Y PARA QUIÉN]. Publico en [INSTAGRAM / TIKTOK / YOUTUBE].
>
> 1. Con Blotato, mirá mis publicaciones de los últimos 30 días y decime cuáles anduvieron mejor y qué tienen en común.
> 2. Buscá en internet qué temas y formatos están funcionando en mi rubro este mes. Pasame las fuentes.
> 3. Proponeme 7 ideas de video de 30 a 45 segundos, una línea cada una con su gancho. Esperá a que elija.
> 4. Con las que elija, escribí cada guion: gancho en la primera frase, una sola idea, cierre con una pregunta. Esperá mi OK.
> 5. Armá cada video con Remotion en formato vertical 1080 por 1920, con gráficos, animaciones y el texto en pantalla. Mostrame cada uno antes de seguir.
> 6. Cuando te diga «dale», subí los videos aprobados a Blotato y programalos uno por día a las [HORA]. Antes de programar, mostrame la lista con día, hora y texto de cada uno.
>
> No publiques ni programes nada sin mi «dale».

Y una vez por semana:

> Con Blotato, traeme las métricas de los videos de la semana pasada. Decime cuáles 2 anduvieron mejor y por qué creés que fue. Proponeme 2 videos nuevos que repitan lo que funcionó, con otro ángulo. Esperá mi OK antes de armarlos.

## Antes de dejarlo andar

- Mirá cada video entero antes de aprobarlo: va con tu nombre.
- Revisá los datos que dice cada guion. Si Claude no te pasó la fuente, pedísela.
- Si en 2 semanas los números no se mueven, cambiá los temas, no la cantidad.

Si querés armar este sistema para tu negocio y no sabés por dónde arrancar, escribime.

## Fuentes

- Remotion, skills para agentes de IA: https://www.remotion.dev/docs/ai/skills (leído el 02/12/2026)
- Remotion, licencia: https://www.remotion.dev/license
- Blotato, resumen para agentes (plataformas, métricas, precios): https://www.blotato.com/llms.txt (leído el 02/12/2026)
- Blotato, herramientas del conector: https://help.blotato.com/start-with-an-ai-agent/mcp/tools (leído el 02/12/2026)
- Blotato, cómo conectarlo a Claude: https://www.blotato.com/claude
