---
title: Wavyn - política de privacidad
description: Qué datos usan las aplicaciones de Wavyn, dónde se guardan, con quién se comparten y cómo borrarlos.
---
# Política de privacidad

En vigor desde el {{date}}. Se aplica a Wavyn - APP, Wavyn - Moderation, Wavyn - Droid, el servidor de Wavyn y esta web.

> {shield-check} **En resumen:** tus cuentas, tus ajustes y tu historial se quedan en tu PC. El servidor de Wavyn solo interviene en lo que no se puede hacer desde tu PC, y guarda una pequeña parte. No hay publicidad ni análisis de lo que haces, y tus datos no se venden.

## {user} Quién es el responsable

XtoManuel, responsable de Wavyn Software, el proyecto de código abierto de [github.com/Wavyn-Software](https://github.com/Wavyn-Software). Para cualquier duda sobre tus datos, o para pedir que se borren, escribe a {{contact}}.

## {@youtube} Los datos de YouTube

Wavyn - APP y Wavyn - Moderation usan los **servicios de la API de YouTube**. Al conectar tu cuenta de YouTube aceptas también las [Condiciones del Servicio de YouTube](https://www.youtube.com/t/terms), y Google trata tus datos según la [Política de Privacidad de Google](https://policies.google.com/privacy).

El permiso que piden es el de gestionar tu cuenta de YouTube (`youtube.force-ssl`), que es el que exige YouTube para gestionar el chat en directo. Con él usan:

| Datos | Para qué | Dónde se guardan |
| --- | --- | --- |
| Nombre, imagen e ID de tu canal | Mostrar qué cuenta está conectada | En tu PC |
| Tu directo: su título, el ID de su chat y cuántos espectadores tiene | Encontrar el chat, cambiar el título y mostrar cuántos te ven | Se leen cuando hacen falta |
| Chat en directo: los mensajes y el nombre, la imagen y el papel de quien escribe | Mostrar el chat y borrar mensajes | En tu PC |
| Las claves de acceso que da Google para tu cuenta | Hacer esas peticiones | En tu PC |

Enviar mensajes, borrarlos y cambiar el título solo ocurre cuando tú lo pides.

Las claves de acceso pasan por el servidor de Wavyn al iniciar sesión y cada vez que se renuevan, porque el secreto de la aplicación está allí. El servidor **no las almacena**: al iniciar sesión las tiene en memoria un minuto como mucho, hasta que las recoge tu aplicación. Los datos de YouTube no se comparten con nadie más.

El uso y la transferencia que hace Wavyn de la información recibida de las API de Google cumplen la [Política de Datos de Usuario de los Servicios API de Google](https://developers.google.com/terms/api-services-user-data-policy), incluidos los requisitos de uso limitado. No se usa para publicidad ni para entrenar modelos de inteligencia artificial, y nadie la lee, salvo que pidas ayuda y la envíes tú, o que lo exija la ley.

### Desconectar YouTube

Desconecta la cuenta en la aplicación: borra las claves de tu PC y retira el permiso en Google. Como las aplicaciones de Wavyn comparten ese permiso, las demás también te pedirán iniciar sesión otra vez. También puedes retirarlo desde tu cuenta de Google.

[Permisos de tu cuenta de Google](https://security.google.com/settings/security/permissions "button external-link")

## {message-square} Twitch, Kick y StreamElements

Sus datos funcionan igual: las claves de acceso, el chat, la actividad y los ajustes se guardan en tu PC, y las claves de Twitch y Kick pasan por el servidor de Wavyn al iniciar sesión y al renovarse.

En Twitch, las aplicaciones leen también quién está en el chat, para mostrarte la lista de espectadores. Se lee al abrirla y no se guarda.

## {server} Qué guarda el servidor de Wavyn

| Datos | Para qué | Cuánto tiempo |
| --- | --- | --- |
| El historial de moderación de los canales de Twitch y Kick: la acción, quién la hizo, a quién, cuándo y sus detalles (como el motivo o el mensaje borrado) | Mostrarlo a todos los moderadores del canal | 90 días, y se borra solo |
| Nombre, imagen e ID de las cuentas de Twitch y Kick que usan ese historial | Comprobar quién puede verlo | Hasta que pidas que se borre |
| El ID de los canales de Kick con el chat abierto | Recibir su chat, que Kick envía al servidor | Mientras el chat está abierto |
| El perfil de versiones antiguas de Wavyn - Moderation: cuentas, canales y grupos | Pasarlo a tu PC al actualizar | Hasta que pidas que se borre |

Quien emite puede dejar de compartir el historial en los ajustes de Wavyn - APP. Los mensajes y eventos de Kick, y los que un moderador envía con `/say`, pasan por el servidor de camino a tu aplicación, y no se guardan. Los comandos que se usan desde Wavyn - Moderation (`/title`, `/ban`...) y quién tiene abierto el canal en ella también pasan por el servidor, para que el dueño del canal los vea en Wavyn - APP: se tienen en memoria unos minutos y no se guardan.

## {bug} Los errores

Si una aplicación falla, envía el error a [Sentry](https://sentry.io/privacy/), que lo guarda en la Unión Europea. Incluye la versión de la aplicación, la de Windows y los datos que lo han causado, que pueden contener el nombre y el mensaje de un espectador. Puedes desactivarlo al instalar la aplicación o en sus ajustes.

## {plug-zap} Otros servicios

Las aplicaciones se conectan desde tu PC a los servicios que necesitan, que reciben tu dirección IP y lo que requiere cada petición:

- **Twitch, Kick, YouTube y StreamElements**: las cuentas que conectes.
- **Un servicio de voces de TikTok**: el texto de las alertas y los mensajes que se leen en el directo con `!tts` o `/say`, solo si usas el texto a voz.
- **IVR y CPW Emotes**: las insignias y los datos públicos de los usuarios de Twitch y Kick.
- **Las descargas de APKMirror, uBlock Origin Lite y LineageOS**: solo en Wavyn - Droid.

El servidor de Wavyn está detrás de [Cloudflare](https://www.cloudflare.com/es-es/privacypolicy/), que trata la dirección IP de cada conexión para protegerlo. Esta web está en [GitHub Pages](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement), que también recibe tu dirección IP. No tiene cookies ni analíticas.

## {trash-2} Borrar tus datos y tus derechos

- **En tu PC**: al desinstalar una aplicación, sus datos se conservan por si la vuelves a instalar. Para borrarlos, elimina sus carpetas: `Wavyn-APP` y `Wavyn - APP`, `Wavyn-Moderation` y `Wavyn - Moderation`, o `Wavyn-Droid` y `Wavyn - Droid`, en `%APPDATA%` y `%LOCALAPPDATA%`.
- **En el servidor**: escribe a {{contact}} y di de qué cuenta se trata. Se borrarán en un máximo de 7 días desde que se compruebe que es tuya.

También puedes pedir una copia de tus datos, corregirlos u oponerte a su uso. Si vives en la Unión Europea y crees que no se tratan bien, puedes reclamar ante la autoridad de protección de datos de tu país; en España, la [AEPD](https://www.aepd.es/).

## {history} Cambios

Si esta política cambia, la nueva versión se publica en esta página con su fecha. Su [historial](https://github.com/Wavyn-Software/wavyn-software.github.io/commits/main/content/es/privacy.md) es público.
