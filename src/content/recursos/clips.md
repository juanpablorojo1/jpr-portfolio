# CLIPS · Tu máquina de clips virales con Claude Code

Palabra: **CLIPS** · Juan Pablo Rojo · 03/12/2026.

La idea: en un directo, cuando pasa algo loco, el chat explota. Ese pico de mensajes marca el momento que vale un clip. Claude Code te arma un programa que baja el directo con su chat, busca los picos y corta los clips solo, en vertical y con subtítulos. Todo gratis y en tu compu.

## Qué necesitás

- **Claude Code** (con tu plan de Claude).
- **TwitchDownloader**: app gratis y de código abierto que baja directos (VODs) de Twitch con todo su chat. **https://github.com/lay295/TwitchDownloader** (usá la versión de línea de comandos, TwitchDownloaderCLI).
- **FFmpeg** para cortar y poner en vertical, y **faster-whisper** para los subtítulos. Claude Code los instala si no los tenés.

## El pedido para pegarle a Claude Code

> Armame una «máquina de clips» en esta carpeta. Paso a paso y explicándome qué instalás:
> 1. Instalá TwitchDownloaderCLI (https://github.com/lay295/TwitchDownloader), FFmpeg y faster-whisper.
> 2. Hacé un script `clips` que reciba el link de un directo (VOD) de Twitch, baje el video y el chat completo en JSON.
> 3. Que cuente los mensajes del chat cada 10 segundos y marque los picos: los momentos con muchos más mensajes que el promedio del directo (empezá con los 10 más altos y dejame cambiar el número).
> 4. Por cada pico, que corte un clip que arranque 20 segundos ANTES del pico (el chat reacciona tarde) y dure 45 segundos.
> 5. Que cada clip quede vertical (9:16, centrado en la acción) y con subtítulos quemados, generados con faster-whisper.
> 6. Que deje todo en una carpeta `clips/` con nombres ordenados por tamaño del pico.
> Al final, probalo con este directo: [LINK DEL DIRECTO] y mostrame la lista de clips con la cantidad de mensajes de cada pico.

Después lo usás con un solo comando: `clips [link del directo]`.

## Ojo con los derechos

El video es del streamer. Antes de subir clips de un directo ajeno, fijate si el streamer permite clips (muchos lo alientan y piden que los menciones) y respetá las reglas de cada plataforma. Para practicar, usalo con tus propios directos o con canales que liberan sus clips.

---
Más guías como esta: https://www.juanpablorojo.info/es/recursos
