# CLONAR · Replica, once skills para rehacer una app a tu manera

Palabra: **CLONAR** · Juan Pablo Rojo · repo leído el 30/11/2026.

La **Replica skill** son once skills de Claude que estudian una app, la rehacen con tu propio código, la prueban y le arreglan lo que sus usuarios odian. Es gratis, de código abierto (licencia MIT), no pide cuenta ni API key. La armó Jake Schincariol, el mismo de la Founder Skill.

Lo importante antes de empezar: **rehace lo que la app hace, no lo que la app es suya.** Copia funciones y recorridos, no el código, el logo, los textos ni el contenido. Y antes de lanzar te obliga a ponerle nombre y marca propios.

## El link

**https://github.com/Jakeschincariol/replica-skill**

## Cómo se instala

La forma fácil: pegale a Claude el link del repo y escribí `install skill`.

```
https://github.com/Jakeschincariol/replica-skill

install skill
```

En Claude Code también se instala como plugin:

```
/plugin marketplace add Jakeschincariol/replica-skill
/plugin install replica-skill@replica-skill
```

Así instalada, las skills aparecen como `/replica-skill:replica-recon` y siguientes. Las herramientas usan Python 3.8 o más nuevo (no hay que instalar nada más).

## Las once, en orden

Cada una lee lo que escribió la anterior en una carpeta `replica/` de tu proyecto.

1. `/replica-recon`: desarma la app que querés rehacer: pantallas, recorridos, componentes y datos. Solo con páginas públicas, capturas, la ficha de la tienda y tu propia cuenta.
2. `/replica-architect`: elige la tecnología, la base de datos y el orden de construcción.
3. `/replica-design`: arma tu sistema de diseño (colores, letras, espacios) con tus propios recursos.
4. `/replica-build`: la construye pantalla por pantalla.
5. `/replica-backend`: usuarios, base de datos, cobros e integraciones.
6. `/replica-test`: recorre cada flujo buscando errores.
7. `/replica-diff`: te da un puntaje de cuánto se parece a la original y qué falta.
8. `/replica-entrepreneur`: lee reseñas reales de la app (tiendas, G2, Capterra, Reddit), ordena de qué se quejan los usuarios, con el link de cada queja, y lo convierte en mejoras para la tuya.
9. `/replica-brand`: le pone nombre, colores y voz propios, y revisa que no quede nada de la original.
10. `/replica-launch`: la página de venta, el precio y la ficha para la tienda.
11. `/replica-deploy`: la publica en tu dominio cuando vos decís que sí.

## Un consejo para arrancar

Antes de rehacer nada, corré solo `/replica-entrepreneur` con la app que estás pensando. Si los usuarios se quejan de algo que vos podés resolver, ahí hay negocio. Si no, te ahorraste semanas.

## La letra chica (del propio repo)

- **No hay clon perfecto garantizado.** Una app de turnos lleva semanas; algo como Excel, mucho más. `/replica-recon` te dice el tamaño antes de arrancar.
- **No te libra de pagar todo.** Si la app depende de su contenido o de su red de usuarios (un catálogo de música, por ejemplo), eso no se copia.
- **Antes de vender, chequeá marca y términos.** El repo lo dice: si hay plata en juego, consultá a un abogado.

Si lo querés probar con una herramienta que pagás todos los meses y no sabés por dónde arrancar, escribime.

## Fuentes

- Repo y README de la Replica skill: https://github.com/Jakeschincariol/replica-skill (leído el 30/11/2026)
