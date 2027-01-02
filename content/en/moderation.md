---
title: Wavyn - Moderation: moderate Twitch, Kick and YouTube channels
description: How to install Wavyn - Moderation, add channels and what each platform lets you do.
---
<img class="app-icon" src="/Wavyn-Moderation.svg" width="72" height="72" alt="">

# Wavyn - Moderation

Moderate the channels of other streamers from a single window: the video, the chat, the activity and a shared history of who did what.

[Download for Windows](download:wavyn-moderation "button-primary download") [Source code](https://github.com/Wavyn-Software/Wavyn-Moderation "button @github") [Report a problem](https://github.com/Wavyn-Software/Wavyn-Moderation/issues "button bug")

## {rocket} Get started

1. Download the installer and open it. Windows may show a warning, because the installers aren't signed yet.
2. Sign in with Twitch, Kick or YouTube. You can add the other accounts from your profile.
3. Choose a channel. Twitch channels appear on their own; add Kick ones once, with the search box in your profile.

> {panels-top-left} To rearrange the modules of a channel, open the padlock in the top bar and drag them by their title.

## {list-checks} What each platform allows

| Action | Twitch | Kick | YouTube |
| --- | --- | --- | --- |
| Read the chat | Yes | Yes | Only your own channel |
| Write | Yes | Yes | No |
| Reply | Yes | Yes | With a mention |
| Delete messages | Yes | Yes | Yes |
| Ban and time out | Yes | Yes | No |
| Warn, AutoMod and pin | Yes | No | No |
| Chat modes | Yes | No | No |

> {info} These are limits of the API of each platform.

- {history} **Shared history**: every moderator of the channel sees who did what, for 90 days. On Kick it includes bans, timeouts and the messages deleted from Wavyn.
- {@youtube} **YouTube**: the chat is checked every 10 seconds. YouTube gives all Wavyn users a single daily quota, so it can run out.

## {database} Your data

Your profile, channels, settings and accounts are kept on your PC, in `%APPDATA%\Wavyn-Moderation`. The shared history is on the Wavyn server; the privacy policy explains it.

[Privacy policy](/en/privacy/ "button shield-check")
