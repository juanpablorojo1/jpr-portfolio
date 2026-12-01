# FIRECRAWL · Que Claude investigue con fuentes de verdad

Palabra: **FIRECRAWL** · Juan Pablo Rojo · páginas oficiales leídas el 30/11/2026.

Que una respuesta de Claude traiga links no quiere decir que esté bien: el link puede estar viejo, roto o no decir lo que Claude cree. **Firecrawl** le da a Claude una forma mejor de investigar: lee páginas enteras, busca en la web y, con **Alexandria**, saca datos de fuentes oficiales (empresas, empleos, estudios), cada uno con el link al original.

## El setup

**En claude.ai o la app de escritorio**
1. Abrí **Customize > Connectors**.
2. Buscá **Firecrawl** en el directorio y tocá conectar.
3. Entrá con tu cuenta de Firecrawl (si no tenés, la creás ahí) y aprobá.

**En Claude Code**
```bash
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp-oauth
```
Después escribí `/mcp`, elegí `firecrawl` e iniciá sesión.

**Cuánto cuesta:** plan gratis con 1.000 créditos por mes, sin tarjeta. El primero pago, 19 USD por mes con 5.000 créditos.

**Probá que anda:**
> Con Firecrawl, leé la página de inicio de [TU WEB] y resumime en 5 líneas qué vendo y a quién.

## Qué es Alexandria

Es la biblioteca de datos de Firecrawl para agentes de IA, lanzada en septiembre de 2026. Junta más de 550 proveedores de datos, sus propios índices y la web en vivo. Entre sus categorías hay **empresas** (134 proveedores: datos, financiación, dueños), **empleos** (19: quién contrata, para qué puesto y desde cuándo) y **personas** (44: contactos profesionales).

Si ya conectaste Firecrawl, ya tenés Alexandria: no hay que instalar nada más. Buscar qué fuente sirve es gratis; usarla gasta los créditos que figuran en cada una.

## 10 casos de uso (copiá y pegá)

**1 · Tu kit de marca**
> Con Firecrawl, sacá el branding de [TU WEB]: colores, letras y logo. Armame un kit de marca de una página.

**2 · Tu marca contra la competencia**
> Hacé lo mismo con [COMPETIDOR 1], [COMPETIDOR 2] y [COMPETIDOR 3]. Armá una tabla: colores, tono, qué prometen en la primera pantalla y en qué me diferencio.

**3 · Precios de la competencia**
> Leé las páginas de precios de [COMPETIDORES]. Pasame una tabla con plan, precio, qué incluye y la fecha y el link de donde lo sacaste.

**4 · Preguntas frecuentes para tu bot**
> Recorré [TU WEB] y armá una lista de preguntas frecuentes con su respuesta, solo con lo que dice el sitio. Si algo no está, marcalo como «falta».

**5 · Revisar tu propia web**
> Recorré [TU WEB] y decime qué links están rotos, qué textos parecen desactualizados (fechas, precios, promociones viejas) y qué páginas no tienen un botón de contacto.

**6 · Noticias de tu rubro**
> Buscá con Firecrawl las novedades de la última semana sobre [TU RUBRO] en Argentina. Solo fuentes con fecha. Una línea por noticia, con el link.

**7 · Empresas que están contratando lo que vos hacés**
> Con Alexandria, buscá empresas en [ZONA] que estén publicando búsquedas de [EL SERVICIO QUE DAS, por ejemplo «community manager»]. Por cada una: nombre, web, puesto, desde cuándo y el link a la búsqueda.

**8 · Ficha de una empresa antes de una reunión**
> Con Alexandria, armame la ficha de [DOMINIO DE LA EMPRESA]: a qué se dedica, tamaño, novedades recientes y qué búsquedas tiene abiertas. Cada dato con su fuente.

**9 · Por qué te puede comprar**
> Con lo que encontraste de [EMPRESA], escribime en 3 líneas por qué mi servicio [TU SERVICIO] le puede servir, usando solo datos que tengan link.

**10 · Estudios sobre un tema**
> Buscá en el índice de investigación de Firecrawl estudios recientes sobre [TEMA]. Pasame los 5 más relevantes con una línea de qué encontraron y el link.

## Antes de usarlo

- **Pedile siempre el link y la fecha de cada dato.** Si no hay link, no es dato.
- **Contactos de personas:** usalos para escribir a quien corresponde, con un mensaje pensado para esa empresa. Nada de mandar lo mismo a cien.
- **Mirá los créditos** que gasta cada consulta antes de pedir cien empresas de una.

Si lo querés armar para buscar clientes y no sabés por dónde arrancar, escribime.

## Fuentes

- Firecrawl, servidor MCP y conector de Claude: https://docs.firecrawl.dev/mcp-server (leído el 30/11/2026)
- Firecrawl, formatos de lectura (branding): https://docs.firecrawl.dev/features/scrape (leído el 30/11/2026)
- Firecrawl, precios: https://www.firecrawl.dev/pricing (leído el 30/11/2026)
- Anuncio de Alexandria, 22/09/2026: https://www.firecrawl.dev/blog/introducing-alexandria-series-b (leído el 30/11/2026)
- Qué es Alexandria, 11/11/2026: https://www.firecrawl.dev/blog/what-is-alexandria (leído el 30/11/2026)
- Catálogo de Alexandria (categorías y proveedores): https://alexandria.firecrawl.dev (leído el 30/11/2026)
