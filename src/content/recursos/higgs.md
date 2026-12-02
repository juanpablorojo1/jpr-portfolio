# HIGGS · Open Higgsfield Skills, un equipo de filmación dentro de Claude

Palabra: **HIGGS** · Juan Pablo Rojo · repo leído el 02/12/2026.

**Open Higgsfield Skills** es un paquete gratis y de código abierto (licencia MIT) de 37 skills que convierten a Claude en un equipo de filmación. Le das una frase y la skill `video-director` reparte el trabajo: escribe la historia, arma los planos, crea las imágenes con FLUX, las anima con LTX y suma voz y subtítulos. Usa solo modelos abiertos que corren en ComfyUI, así que no pagás créditos por cada video.

Salió de la comunidad del reto **Open Source Higgsfield** de ComfyUI (octubre de 2026, 25.000 dólares en premios), que buscaba rehacer en código abierto lo que hace Higgsfield.

Antes de instalar, tres cosas:

- **Está verde.** El propio repo dice que la mayoría de los flujos no se corrieron enteros en una placa de video. Tomalo como algo para experimentar, no para entregarle a un cliente.
- **Pide placa de video.** Para borradores, unos 16 GB de memoria de video; para video con LTX, 24 GB o más. Si no tenés, se puede usar Google Colab con una L4 o una A100, que se paga por hora de uso.
- **No trae los modelos.** Se bajan aparte, y cada uno tiene su licencia (la de LTX-2 no es de código abierto).

## El link

**https://github.com/mojomast/open-higgsfield-skills**

## Qué necesitás

- **ComfyUI** andando: en tu compu, en un Colab con túnel o en un servidor.
- **Claude Code** (también anda con Codex, Cursor y otros agentes que leen skills).
- Python 3.9 o más nuevo y ffmpeg.

## Cómo se instala

En una terminal:

```
git clone https://github.com/mojomast/open-higgsfield-skills
cd open-higgsfield-skills
mkdir -p ~/.claude/skills && cp -r skills/* ~/.claude/skills/
```

Después le decís dónde está tu ComfyUI (si corre en tu compu, es esta dirección; si es un Colab, la del túnel):

```
export COMFY_URL=http://127.0.0.1:8188
```

Si no te llevás con la terminal, pegale a Claude Code el link del repo y pedile: «Instalá estas skills y dejame ComfyUI conectado. Antes de bajar cualquier modelo, decime cuánto pesa y cuánta memoria de video pide».

## Cómo se usa

1. Primero corré la skill `comfyui-preflight`: revisa que tu ComfyUI tenga lo que hace falta antes de gastar tiempo de placa.
2. Después, en Claude Code, escribí `/video-director` o pedilo con tus palabras: «Usá video-director para hacer un corto de 30 segundos sobre [TU IDEA]».
3. Arrancá con un video corto y en calidad borrador. Si sale bien, subí la calidad.

## Si no tenés placa de video

El repo trae `google-colab-runner` para correr ComfyUI en Colab. El propio repo aclara que ese camino solo se probó contra un ComfyUI simulado, así que puede fallar.

Si querés sumar video con IA a tu trabajo y no sabés por dónde arrancar, escribime.

## Fuentes

- Repo y README de Open Higgsfield Skills: https://github.com/mojomast/open-higgsfield-skills (leído el 02/12/2026)
- ComfyUI, reto Open Source Higgsfield y ganadores: https://www.comfy.org/open-source-higgsfield (leído el 02/12/2026)
- ComfyUI Wiki, anuncio del reto con 25.000 dólares en premios: https://comfyui-wiki.com/en/news/2026-10-15-open-source-higgsfield (leído el 02/12/2026)
