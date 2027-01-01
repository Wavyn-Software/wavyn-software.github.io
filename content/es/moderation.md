---
title: Wavyn - Moderation: modera canales de Twitch, Kick y YouTube
description: Cómo instalar Wavyn - Moderation, añadir canales y qué permite cada plataforma.
---
<img class="app-icon" src="/Wavyn-Moderation.svg" width="72" height="72" alt="">

# Wavyn - Moderation

Modera los canales de otros streamers desde una sola ventana: el vídeo, el chat, la actividad y un historial compartido de quién ha hecho qué.

[Descargar para Windows](download:wavyn-moderation "button-primary download") [Código](https://github.com/Wavyn-Software/Wavyn-Moderation "button @github") [Informar de un problema](https://github.com/Wavyn-Software/Wavyn-Moderation/issues "button bug")

## {rocket} Empezar

1. Descarga el instalador y ábrelo. Windows puede mostrar un aviso, porque los instaladores todavía no van firmados.
2. Inicia sesión con Twitch, Kick o YouTube. Las demás cuentas se añaden desde el perfil.
3. Elige un canal. Los de Twitch salen solos; los de Kick se añaden una vez, con el buscador del perfil.

> {panels-top-left} Para recolocar los módulos de un canal, abre el candado de la barra superior y arrástralos por su título.

## {list-checks} Qué permite cada plataforma

| Acción | Twitch | Kick | YouTube |
| --- | --- | --- | --- |
| Leer el chat | Sí | Sí | Solo el de tu canal |
| Escribir | Sí | Sí | No |
| Responder | Sí | Sí | Con una mención |
| Borrar mensajes | Sí | Sí | Sí |
| Banear y timeout | Sí | Sí | No |
| Advertir, AutoMod y fijar | Sí | No | No |
| Modos del chat | Sí | No | No |

> {info} Son límites de la API de cada plataforma.

- {history} **Historial compartido**: todos los moderadores del canal ven quién ha hecho qué, durante 90 días. En Kick incluye los baneos, los timeouts y los mensajes borrados desde Wavyn.
- {@youtube} **YouTube**: el chat se consulta cada 10 segundos. YouTube da una sola cuota diaria para todos los usuarios de Wavyn, así que puede agotarse.

## {database} Tus datos

El perfil, los canales, los ajustes y las cuentas se guardan en tu PC, en `%APPDATA%\Wavyn-Moderation`. El historial compartido está en el servidor de Wavyn; lo explica la política de privacidad.

[Política de privacidad](/es/privacy/ "button shield-check")
