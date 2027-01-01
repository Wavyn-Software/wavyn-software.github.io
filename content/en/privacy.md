---
title: Wavyn - privacy policy
description: What data the Wavyn apps use, where it is kept, who it is shared with and how to delete it.
---
# Privacy policy

In force since {{date}}. It covers Wavyn - APP, Wavyn - Moderation, Wavyn - Droid, the Wavyn server and this website.

> {shield-check} **In short:** your accounts, settings and history stay on your PC. The Wavyn server only takes part in what can't be done from your PC, and keeps a small part of it. There are no ads, no analytics of what you do, and your data isn't sold.

## {user} Who is responsible

XtoManuel, who runs Wavyn Software, the open-source project at [github.com/Wavyn-Software](https://github.com/Wavyn-Software). For any question about your data, or to ask for it to be deleted, write to {{contact}}.

## {@youtube} YouTube data

Wavyn - APP and Wavyn - Moderation use **YouTube API Services**. By connecting your YouTube account you also accept the [YouTube Terms of Service](https://www.youtube.com/t/terms), and Google handles your data under the [Google Privacy Policy](https://policies.google.com/privacy).

The permission they ask for is to manage your YouTube account (`youtube.force-ssl`), which is the one YouTube requires to manage the live chat. With it, they use:

| Data | What for | Where it is kept |
| --- | --- | --- |
| Name, picture and ID of your channel | To show which account is connected | On your PC |
| Your live stream: its title, its chat ID and its number of viewers | To find the chat, change the title and show how many are watching | Read when needed |
| Live chat: messages and the names, pictures and roles of who writes | To show the chat and delete messages | On your PC |
| The access keys Google gives for your account | To make those requests | On your PC |

Sending messages, deleting them and changing the title only happen when you ask for it.

The access keys go through the Wavyn server when you sign in and each time they are renewed, because the secret of the app is kept there. The server **doesn't store them**: after you sign in, it holds them in memory for one minute at most, until your app collects them. YouTube data isn't shared with anyone else.

Wavyn's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements. It isn't used for advertising or to train artificial intelligence models, and nobody reads it, unless you ask for help and send it yourself, or the law requires it.

### Disconnecting YouTube

Disconnect the account in the app: it deletes the keys from your PC and gives the permission back to Google. As the Wavyn apps share that permission, the others will also ask you to sign in again. You can also remove it from your Google Account.

[Permissions of your Google Account](https://security.google.com/settings/security/permissions "button external-link")

## {message-square} Twitch, Kick and StreamElements

Their data works in the same way: the access keys, the chat, the activity and the settings are kept on your PC, and the keys of Twitch and Kick go through the Wavyn server to sign in and to be renewed.

On Twitch, the apps also read who is in the chat, to show you the list of viewers. It is read when you open it and it isn't kept.

## {server} What the Wavyn server keeps

| Data | What for | How long |
| --- | --- | --- |
| Moderation history of Twitch and Kick channels: the action, who did it, who it was done to, when, and its details (such as the reason or the deleted message) | To show it to all the moderators of the channel | 90 days, and then it is deleted on its own |
| Name, picture and ID of the Twitch and Kick accounts that use that history | To check who can see it | Until you ask for it to be deleted |
| The ID of the Kick channels whose chat is open | To receive their chat, which Kick sends to the server | While the chat is open |
| The profile of old versions of Wavyn - Moderation: accounts, channels and groups | To move it to your PC when you update | Until you ask for it to be deleted |

The streamer can stop sharing the history in the settings of Wavyn - APP. The messages and events of Kick, and the ones a moderator sends with `/say`, go through the server on their way to your app, and aren't stored. The commands used from Wavyn - Moderation (`/title`, `/ban`...) and who has the channel open in it also go through the server, so the channel owner sees them in Wavyn - APP: they are held in memory for a few minutes and aren't stored.

## {bug} Errors

If an app fails, it sends the error to [Sentry](https://sentry.io/privacy/), which stores it in the European Union. It includes the version of the app, the one of Windows and the data that caused it, which may contain the name and the message of a viewer. You can turn it off when you install the app or in its settings.

## {plug-zap} Other services

The apps connect from your PC to the services they need, which receive your IP address and what each request requires:

- **Twitch, Kick, YouTube and StreamElements**: the accounts you connect.
- **A TikTok voice service**: the text of the alerts and the messages read on the stream with `!tts` or `/say`, only if you use text to speech.
- **IVR and CPW Emotes**: badges and public data of Twitch and Kick users.
- **APKMirror, uBlock Origin Lite and LineageOS downloads**: only in Wavyn - Droid.

The Wavyn server is behind [Cloudflare](https://www.cloudflare.com/privacypolicy/), which handles the IP address of each connection to protect it. This website is on [GitHub Pages](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement), which also receives your IP address. It has no cookies and no analytics.

## {trash-2} Deleting your data and your rights

- **On your PC**: uninstalling an app keeps its data, in case you install it again. To delete it, remove its folders: `Wavyn-APP` and `Wavyn - APP`, `Wavyn-Moderation` and `Wavyn - Moderation`, or `Wavyn-Droid` and `Wavyn - Droid`, in `%APPDATA%` and `%LOCALAPPDATA%`.
- **On the server**: write to {{contact}} and say which account it is. It will be deleted within 7 days of checking that it is yours.

You can also ask for a copy of your data, correct it, or object to its use. If you live in the European Union and think it isn't handled properly, you can complain to the data protection authority of your country.

## {history} Changes

If this policy changes, the new version is published on this page with its date. Its [history](https://github.com/Wavyn-Software/wavyn-software.github.io/commits/main/content/en/privacy.md) is public.
