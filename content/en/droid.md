---
title: Wavyn - Droid: Android apps as an OBS source
description: How to run Android apps on Windows with Wavyn - Droid and show them in OBS Studio.
---
<img class="app-icon" src="/Wavyn-Droid.svg" width="72" height="72" alt="">

# Wavyn - Droid

Run Android apps on Windows and show them in OBS Studio, without a phone or a capture card.

[Download for Windows](download:wavyn-droid "button-primary download") [Source code](https://github.com/Wavyn-Software/Wavyn-Droid "button @github") [Report a problem](https://github.com/Wavyn-Software/Wavyn-Droid/issues "button bug")

## {list-checks} Before you start

- {hard-drive} 8 GB of free disk space: the first time, Wavyn downloads the Android it needs (1.3 GB).
- {cpu} Virtualization turned on in the BIOS, and the Windows feature "Windows Hypervisor Platform". If something is missing, the app tells you what to turn on.

## {rocket} Get started

1. Download the installer and open it. Windows may show a warning, because the installers aren't signed yet.
2. Drag an APK, APKS, XAPK or APKM file onto the window, or find the app in the catalog.
3. Click the app to open it. The first time takes a few minutes; after that, about half a minute.
4. Copy the link for OBS: the **overlay** is only the picture, for a browser source; the **panel** has the controls, for a custom browser dock.

> {info} The **Esc** key is the Android "Back" button. Both links are always the same and show the app that is running.

## {info} Good to know

That Android is LineageOS, without Google services, so apps that depend on them may fail. It uses about 2.3 GB of memory until you go back to the start, press **Turn off** or close Wavyn. The data of your apps is kept.
