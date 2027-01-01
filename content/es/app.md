---
title: Wavyn - APP: overlays, alertas y chat para OBS
description: Cómo instalar Wavyn - APP, conectar tus cuentas y añadir sus overlays y paneles a OBS Studio.
---
<img class="app-icon" src="/Wavyn-APP.svg" width="72" height="72" alt="">

# Wavyn - APP

Overlays, alertas y un solo chat para tus directos de Twitch, Kick y YouTube. La aplicación se queda en la bandeja de Windows y sirve los overlays desde tu propio PC.

<a class="button" href="https://bcknd.xtomanuel.dev/wavyn-app/download">Descargar para Windows</a> [Código](https://github.com/Wavyn-Software/Wavyn-APP)

## Empezar

1. Descarga el instalador y ábrelo. Windows puede mostrar un aviso, porque los instaladores todavía no van firmados.
2. En el **Dashboard**, conecta tus cuentas. Las alertas y el chat llegan a través de StreamElements.
3. En OBS, añade una fuente de **navegador** con la dirección del overlay que quieras.

Wavyn tiene que estar abierto para que funcionen los overlays. Lo que cambias en la aplicación se ve al momento en OBS.

## Overlays

| Overlay | Dirección |
| --- | --- |
| Alertas | `http://localhost:5180/alerts` |
| Chat | `http://localhost:5180/chat` |
| Chat vertical | `http://localhost:5180/vertical-chat` |
| Chat en una línea | `http://localhost:5180/lineal-chat` |
| Chat de WhatsApp | `http://localhost:5180/wa-chat` |
| Encuestas | `http://localhost:5180/polls` |
| Predicciones | `http://localhost:5180/predictions` |
| Temporizadores | `http://localhost:5180/timers` |
| Redes sociales | `http://localhost:5180/social-media` |
| Evento | `http://localhost:5180/event` |
| Pantallas | `http://localhost:5180/starting-soon`, `/be-right-back` y `/ending` |

Las encuestas y las predicciones son solo de Twitch.

## Paneles dentro de OBS

Añade un **panel de navegador personalizado** con `http://localhost:5180/panel/` y el nombre de la sección. Por ejemplo, el chat de las tres plataformas está en `http://localhost:5180/panel/multi-chat`.

## El formato de los temporizadores

Cada temporizador se escribe con un formato. Cada variable se cambia por su parte del tiempo:

| Variable | Qué muestra |
| --- | --- |
| `{d}` | Los días |
| `{hh}` o `{h}` | Las horas, con dos cifras o tal cual |
| `{min}` o `{m}` | Los minutos |
| `{seg}` o `{s}` | Los segundos |
| `{dec}` y `{mil}` | Las décimas y las milésimas |

Lo que pongas entre `[ ]` solo sale si hace falta: `[{d}d ]{hh}:{min}:{seg}` oculta los días cuando no queda ninguno.

## Tus ajustes

Los ajustes, el historial y las cuentas se guardan en tu PC, en `%APPDATA%\Wavyn-APP`. Lo que envía la aplicación está en la [política de privacidad](/es/privacy/).
