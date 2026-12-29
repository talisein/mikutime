---
title: Mikumiku Setlists
url: /bot/
description: A Discord bot that knows which songs Hatsune Miku sang at which concert. How to install and use it.
menus:
  main:
    name: Discord Bot
    weight: 40
---

Mikumiku Setlists is a Discord bot that knows the setlists of Hatsune Miku's
concerts: Miku Expo, Magical Mirai, Snow Miku and more. Ask it what was played at
a show, when a song was last performed, or when the next concert is.

**[Add Mikumiku Setlists to Discord](https://discord.com/oauth2/authorize?client_id={{< param "bot.clientID" >}})**

## Installing

Open the link above, log in to Discord if it asks you to, and choose where to add
the bot:

- **To a server**, for everybody there. You need the *Manage Server* permission.
- **To your account**, to use it yourself wherever you are on Discord.

Then choose *Authorize*, type `/setlist` in a channel and pick a concert.

### Pinned setlists

In a server that the bot was added to, it keeps its setlists up to date if you pin
them. For that, it needs the permissions *View Channels* and *Read Message History*
in the channel. In most servers everybody has them, so you only need to give them to
the bot for a restricted channel. The commands work without them.

## Commands

| Command | What it shows |
|---|---|
| `/setlist <event>` | The setlist of a concert |
| `/setlistlast <event>` | The same, with when each song was played before |
| `/setlistmodules <event>` | The same, with what the singers wore for each song, as far as we know |
| `/song <song>` | Details of a song |
| `/last <song>` | When a song was last played, every time before that, and at how many shows. If you recorded [concerts you attended](#concerts-you-attended), also which of them had it |
| `/lastp <producer>` | Like `/last`, but finds the song by its producer |
| `/producer <producer>` | The songs of a producer |
| `/module <name>` | What a singer wore on stage: a picture, and the songs and concerts it was worn for. Finds it by the name of the module or of a song. The [modules page](/modules/) has them all |
| `/freq` | The songs played most often |
| `/freqtour <series>` | The songs played most often in one concert series |
| `/nextlive [tour]` | When and where the next concert is |
| `/lvchart [only_new]` | Localvoid's weekly Vocaloid chart |
| `/attended [tour]` | The concerts you attended. With a tour, which of its shows you were at, to add or remove them |
| `/mystats` | What you heard at the [concerts you attended](#concerts-you-attended): how many songs by each singer, and how much of everything ever played live |
| `/mydebuts` | The songs you heard on the tour where they were first played live, at any of its shows |
| `/mymisses` | The songs you have never heard live, the most played first. You can leave out concert series |
| `/mylast <song>` | When you last heard a song live, and on which tours before that |
| `/config` | The settings of your server |
| `/erase-my-data` | What the bot stores about you, and a button to delete it |

`/song`, `/last`, `/lastp`, `/module` and `/nextlive` answer in the channel, for everybody to
see. Only you see the other answers. Those of `/setlist`, `/setlistlast`,
`/setlistmodules` and `/producer` can have a button to post them to the channel: in a server, for those
with the *Pin Messages* permission, and for everybody if a producer has only a few
songs. `/mystats` has such a button too: in a server, for those with the *Pin Messages*
permission.

### Concerts you attended

Type `/attended` with a tour, a year or a city, such as *Seoul 2025*. Pick the tour,
then every show you were at. `/attended` alone shows your list, and only you see
that answer. `/mystats`, `/mydebuts` and `/mymisses` sum up what you heard there, and what you didn't.
`/mylast` with a song says where you last heard it. A song counts once for each show, and a duet counts for each of its singers.

When you use `/last` or `/lastp`, the answer has the tours where you heard the song in
bold, and says at how many shows you did. Everybody in the channel sees that. They also
see your `/mystats` if you press its button to post it. Other
commands that answer in public may add such details too, but only when you use them
yourself. The [Privacy Policy](/bot/privacy/) says what is stored.

## Spoilers

Setlists of recent concerts are covered as spoilers, until 36 hours after the last
show. If your server has channels where spoilers are fine, somebody with the
*Manage Channels* permission can pick them with `/config`.

## Source code

The bot is free software. Its source is at
[talisein/songbot](https://github.com/talisein/songbot), and that of the modified
database library it uses at
[talisein/rpms-sqlite-orm](https://github.com/talisein/rpms-sqlite-orm).

## Terms and privacy

- [Terms of Service](/bot/terms/)
- [Privacy Policy](/bot/privacy/)

Questions? Write to {{< email "bot.contact" >}}.
