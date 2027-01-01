---
title: Wavyn - Droid: aplicaciones de Android como fuente de OBS
description: Cómo ejecutar aplicaciones de Android en Windows con Wavyn - Droid y mostrarlas en OBS Studio.
---
<img class="app-icon" src="/Wavyn-Droid.svg" width="72" height="72" alt="">

# Wavyn - Droid

Ejecuta aplicaciones de Android en Windows y muéstralas en OBS Studio, sin móvil ni capturadora.

<a class="button" href="https://bcknd.xtomanuel.dev/wavyn-droid/download">Descargar para Windows</a> [Código](https://github.com/Wavyn-Software/Wavyn-Droid)

## Antes de empezar

- 8 GB libres en el disco: la primera vez, Wavyn descarga el Android que necesita (1,3 GB).
- La virtualización activada en la BIOS y la característica de Windows «Plataforma del hipervisor de Windows». Si falta algo, la aplicación te dice qué activar.

## Empezar

1. Descarga el instalador y ábrelo. Windows puede mostrar un aviso, porque los instaladores todavía no van firmados.
2. Arrastra un archivo APK, APKS, XAPK o APKM a la ventana, o busca la aplicación en el catálogo.
3. Pulsa la aplicación para abrirla. La primera vez tarda unos minutos; después, alrededor de medio minuto.
4. Copia el enlace para OBS: el **overlay** es solo la imagen, para una fuente de navegador; el **panel** lleva los controles, para un panel de navegador personalizado.

La tecla **Esc** es el botón «Atrás» de Android. Los dos enlaces son siempre los mismos y muestran la aplicación que se esté ejecutando.

## Conviene saber

Ese Android es LineageOS, sin servicios de Google: las aplicaciones que dependen de ellos pueden fallar. Usa unos 2,3 GB de memoria hasta que vuelves al inicio, pulsas **Apagar** o cierras Wavyn. Los datos de tus aplicaciones se conservan.
