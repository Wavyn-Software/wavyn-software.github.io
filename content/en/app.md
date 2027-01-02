---
title: Wavyn - APP: overlays, alerts and chat for OBS
description: How to install Wavyn - APP, connect your accounts and add its overlays and docks to OBS Studio.
---
<img class="app-icon" src="/Wavyn-APP.svg" width="72" height="72" alt="">

# Wavyn - APP

Overlays, alerts and a single chat for your Twitch, Kick and YouTube streams. The app stays in the Windows tray and serves the overlays from your own PC.

[Download for Windows](download:wavyn-app "button-primary download") [Source code](https://github.com/Wavyn-Software/Wavyn-APP "button @github") [Report a problem](https://github.com/Wavyn-Software/Wavyn-APP/issues "button bug")

## {rocket} Get started

1. Download the installer and open it. Windows may show a warning, because the installers aren't signed yet.
2. In the **Dashboard**, connect your accounts. Alerts and chat arrive through StreamElements.
3. In OBS, add a **browser** source with the address of the overlay you want.

> {info} Wavyn has to be open for the overlays to work. What you change in the app shows in OBS right away.

## {layers} Overlays

| Overlay | Address |
| --- | --- |
| Alerts | `http://localhost:5180/alerts` |
| Chat | `http://localhost:5180/chat` |
| Vertical chat | `http://localhost:5180/vertical-chat` |
| One-line chat | `http://localhost:5180/lineal-chat` |
| WhatsApp-style chat | `http://localhost:5180/wa-chat` |
| Polls | `http://localhost:5180/polls` |
| Predictions | `http://localhost:5180/predictions` |
| Timers | `http://localhost:5180/timers` |
| Social media | `http://localhost:5180/social-media` |
| Event | `http://localhost:5180/event` |
| Starting screen | `http://localhost:5180/starting-soon` |
| Break screen | `http://localhost:5180/be-right-back` |
| Ending screen | `http://localhost:5180/ending` |

> {@twitch} Polls and predictions are only available on Twitch.

## {panels-top-left} Panels inside OBS

Add a **custom browser dock** with `http://localhost:5180/panel/` and the name of the section. For example, the chat of the three platforms is at `http://localhost:5180/panel/multi-chat`.

## {plug-zap} Stream Deck and other programs

Pause the alerts, control the timers or show an overlay with a button that also shows how each one is.

| Program | Plugin |
| --- | --- |
| [Elgato Stream Deck](https://www.elgato.com/downloads) | [Download](https://github.com/Wavyn-Software/Wavyn-Stream-Deck/releases/latest/download/Wavyn-APP.streamDeckPlugin) |
| [MiraBox Stream Dock](https://mirabox.net/pages/download) | [Download](https://github.com/Wavyn-Software/Wavyn-Stream-Deck/releases/latest/download/Wavyn-APP.sdPlugin) |
| [Macro Deck 3](https://macro-deck.app/) | [Download](https://github.com/Wavyn-Software/Wavyn-Macro-Deck/releases/latest/download/Wavyn-APP.macroDeckPlugin) |

The **Stream Deck and other programs** page of the app also has the address of everything you can control, for any program that makes HTTP requests.

[Stream Deck](https://github.com/Wavyn-Software/Wavyn-Stream-Deck "button @github") [Macro Deck](https://github.com/Wavyn-Software/Wavyn-Macro-Deck "button @github")

## {timer} Timer formats

Each timer is written with a format. A variable is replaced with its part of the time:

| Variable | What it shows |
| --- | --- |
| `{d}` | Days |
| `{hh}` or `{h}` | Hours, with two digits or as they are |
| `{min}` or `{m}` | Minutes |
| `{seg}` or `{s}` | Seconds |
| `{dec}` and `{mil}` | Tenths and thousandths |

Anything between `[ ]` only shows when it's needed: `[{d}d ]{hh}:{min}:{seg}` hides the days when there are none left.

## {settings} Your settings

Settings, history and accounts are kept on your PC, in `%APPDATA%\Wavyn-APP`. The privacy policy says what the app sends.

[Privacy policy](/en/privacy/ "button shield-check")
