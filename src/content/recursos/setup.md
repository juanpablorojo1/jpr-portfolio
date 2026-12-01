# SETUP · Ootto, el conector para que Claude arme y programe tus reels

Palabra: **SETUP** · Juan Pablo Rojo · páginas de Ootto leídas el 30/11/2026.

**Ootto** es un servicio pago que se conecta a Claude. Lee tu negocio, investiga qué reels funcionan en tu rubro, te arma reels y carruseles, los cambia cuando se lo pedís y los programa en Instagram **solo cuando vos aprobás**. También lee las vistas, los «me gusta» y los comentarios de tus publicaciones.

Antes de pagar, lo que tenés que saber:

- **Es pago y no tiene plan gratis.** El más barato sale 10 USD por semana; el más elegido, 48 USD por mes. Hay planes donde lo hacen ellos por vos, desde 199 USD por mes.
- **Hoy publica en Instagram.** Su página no menciona YouTube.
- **Probalo una semana antes de comprometerte.** El plan semanal te deja ver si te sirve sin pagar un mes.

## Cómo se conecta (unos 2 minutos)

1. Creá tu cuenta en **ootto.ai** y cargá tu marca: tu web, tu Instagram o una línea de qué vendés.
2. En Claude, abrí **Customize > Connectors**.
3. Tocá **+ Add** y elegí **Add custom connector**. Ootto no está en el directorio de Claude: si lo buscás ahí, no aparece.
4. Nombre: `Ootto`. URL: `https://mcp.ootto.ai/mcp`. Las opciones avanzadas, vacías.
5. Tocá **Connect**, entrá a Ootto con la misma cuenta y tocá **Allow**.

En Claude Code: `claude mcp add --transport http ootto https://mcp.ootto.ai/mcp` y después iniciás sesión.

Ootto recomienda Claude Pro o Max. En el plan gratis de Claude podés tener un solo conector personalizado.

## Los prompts (de a uno)

**1 · Investigar el rubro**
> Con Ootto, buscá 10 reels que estén funcionando en mi rubro [TU RUBRO] en Argentina. De cada uno decime el gancho, la estructura y por qué creés que funcionó. No crees nada todavía.

**2 · Ideas**
> Con lo que encontraste y lo que sabés de mi marca, proponeme 7 ideas de reel para esta semana. Una línea cada una, con el gancho. Esperá a que elija.

**3 · Armar**
> Armá los reels de las ideas [NÚMEROS] en Ootto, con subtítulos. No programes nada. Pasame el link para verlos.

**4 · Corregir**
> En el reel [NOMBRE], cambiá [QUÉ]. Guardá la versión anterior.

**5 · Programar**
> Programá los reels que aprobé: uno por día a las [HORA], de lunes a viernes. Antes de programar, mostrame la lista con día, hora y texto de cada uno, y esperá mi «dale».

**6 · Aprender de los números**
> Leé las vistas, los «me gusta» y los comentarios de mis últimos 20 posts. Decime qué tienen en común los 3 que mejor anduvieron y qué cambiarías en los próximos.

## Antes de dejarlo andar solo

- Revisá cada reel antes de aprobarlo: va con tu nombre.
- Mirá cuántos créditos te gasta cada cosa en el panel de Ootto antes de pedir cincuenta reels.

Si querés armar tu sistema de contenido con IA y no sabés por dónde arrancar, escribime.

## Fuentes

- Ootto, guía del conector para Claude: https://ootto.ai/claude-connector (leída el 30/11/2026)
- Ootto, precios: https://ootto.ai/pricing (leída el 30/11/2026)
- Ootto, página principal (fundador y funciones): https://ootto.ai (leída el 30/11/2026)
- Ayuda de Claude, conectores personalizados: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp (leído el 30/11/2026)
