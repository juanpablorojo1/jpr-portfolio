# TOKENS · Graphify: que Claude lea tu proyecto sin gastar de más

Palabra: **TOKENS** · Juan Pablo Rojo · revisado el 05/12/2026.

**Graphify** convierte tu proyecto (código, documentos, PDF, imágenes) en un grafo: qué función llama a cuál, qué depende de qué. Después Claude consulta ese grafo en vez de abrir archivo por archivo, y así gasta muchos menos tokens para entender el proyecto. Es gratis y de código abierto. Lo hace Graphify Labs.

Una aclaración honesta: cuánto ahorrás depende del proyecto. En uno chico casi no se nota; en uno grande, con muchas carpetas, sí. No reemplaza a un plan más grande si de verdad usás Claude todo el día: te ayuda a estirar el que ya tenés.

## El link

**https://github.com/Graphify-Labs/graphify**

## Cómo se instala

La forma fácil: pegale esto a Claude Code.

```
https://github.com/Graphify-Labs/graphify

Instalá Graphify y armá el grafo de este proyecto con /graphify.
```

A mano, en la terminal:

```
uv tool install graphifyy
graphify install
```

(El paquete se llama `graphifyy`, con dos «y». El comando sigue siendo `graphify`.)

## Cómo se usa

1. Abrí Claude Code en la carpeta de tu proyecto.
2. Escribí `/graphify` y esperá a que termine. Te deja todo en la carpeta `graphify-out/`, con un mapa que podés abrir en el navegador (`graph.html`).
3. Desde ahí, preguntale a Claude lo que quieras del proyecto: va a usar el grafo primero.
4. Cuando cambies cosas, `/graphify --update` rehace solo lo nuevo.
