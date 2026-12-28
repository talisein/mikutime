---
title: Mikumiku Setlists Privacy Policy
url: /bot/privacy/
description: What the Discord bot Mikumiku Setlists stores, why, for how long, and how to have it deleted.
---

*In effect from December 28, 2026.*

**In short:** the bot doesn't keep who used which command. If you tell it which
concerts you attended, it keeps that list until you delete it, and public answers to
your own commands may show some of it. If you change a server's settings, it records
that for 30 days. If you pin one of its posts in a direct message, it remembers that
conversation's ID. `/erase-my-data` deletes what is yours.
Nothing is sold, and there are no ads.

[Mikumiku Setlists](/bot/) is a Discord bot run by talisein ("I" below), who is
responsible for the data described here. You can reach me at
{{< email "bot.contact" >}}.

## What the bot stores

| What | Why | For how long |
|---|---|---|
| The settings of a server: its ID, and the IDs of its spoiler channels | To apply the settings | Until they are changed, or somebody who manages the server asks me to delete them. Removing the bot does not delete them. |
| The shows you recorded with `/attended`, with your user ID. This says where you were on those dates. Not your username, or when or where you recorded them. | To show you your list and statistics about it, and to add what you attended to the public answers to your own commands: see [below](#concerts-you-attended-in-public-answers) | Until you remove them, or use `/erase-my-data` |
| Changes made with `/config`: who made them, where and when, and the old and new value | To trace mistakes and abuse | 30 days |
| Posts of the bot that somebody pinned: the command, the song, producer or concert, and the IDs of the messages, channel and server. Not who asked for or pinned them. In a direct message, the channel ID stands for your conversation with the bot. | To keep pinned setlists up to date | Until the messages are deleted. Unpinning them is not enough. In a direct message, `/erase-my-data` also deletes this. |
| That you used `/erase-my-data`: your user ID and when, and if you used it in a direct message, that conversation's ID | To erase your data again if I have to restore a backup | 400 days, when the backups from before it are gone |
| Technical logs: errors, the names of servers the bot is in, and IDs of servers, channels and messages. No usernames or user IDs. | To keep the bot running and find faults | About 18 months |
| How often each command is used, without who used it | To see that the bot works | Indefinitely |

Backups of all this, except the logs and the counts of commands, are kept for up to
about a year. The records of `/config` changes are left out of them.

## Concerts you attended, in public answers

If you recorded shows with `/attended`, the answers to your own commands may use them,
**and everybody in the channel sees those answers**. `/last` and `/lastp` mention you, and
show which tours you heard the song on and at how many shows. `/mystats` shows only you
how many shows, tours and cities you were at and what you heard there, until you press its
button to post that to the channel, with a mention of you. Other commands that answer
in public may add such details too.

This happens only when you use the command yourself, never when somebody else does. If
you don't want it, don't record any shows, or delete them with `/erase-my-data`. That
doesn't remove answers already posted: they are messages on Discord.

## What it doesn't do

- **It doesn't store your commands.** What you type into a command is used to answer
  it. Only what the table above lists is stored, such as a pinned post. The bot
  remembers its latest public posts until it restarts, in case one gets pinned.
- **It doesn't collect your messages.** Discord tells the bot about activity in
  channels it can see. It uses that only to know which channels there are, and to
  notice when its own posts are pinned or deleted.
- **It doesn't sell your data**, share it for advertising, or build profiles.

## Why I may use this data

Under the GDPR, the legal basis is legitimate interests: running the bot, giving
servers the settings they chose, keeping the list of concerts that you asked it to
keep, using it in the answers to your own commands, and protecting it and them from
abuse. You don't have to record any concerts, and can delete your list at any time.

## Who else gets it

- **Discord**, which every command and answer goes through. See
  [Discord's privacy policy](https://discord.com/privacy).
- **DigitalOcean**, which hosts the server that the bot runs on.

I would also hand over data if the law required it. The bot's data and logs are
stored in the United States.

## Your rights

Wherever you live, you can ask me to:

- tell you what is stored about you, and send you a copy
- correct it
- delete it
- limit how it is used

It costs nothing, and I will answer within a month.

**To delete it yourself**, use `/erase-my-data`. It shows how much is stored, and asks
before it deletes anything. Use it in your direct messages with the bot to also delete
which of its posts are pinned there. To see or correct your list of concerts, use
`/attended`.

**For anything else**, or if you can't use the bot, write to
{{< email "bot.contact" >}} with your Discord
username. Before I send or delete anything, I will ask you to confirm the request
from that Discord account. All that the bot knows of you is that account, so without
access to it, I can't tell whether the data is yours, and can't act on the request.

**One exception:** records of `/config` changes stay for their full 30 days, even if
you use `/erase-my-data` or ask me to delete your data. Otherwise somebody could misuse
`/config` and then erase the evidence. You can still ask for a copy of them.

What is deleted can remain in backups until they expire. If I have to restore a backup,
what you erased is erased again. If the server is lost completely, that can miss
erasures from the last day or so before, so please check then. Single shows that you
removed from your list can come back with a backup, and you can remove them again.

You can also complain to the data protection authority where you live.

## Your right to object

If you have a particular reason why I shouldn't keep or use your data, **including
the records of `/config` changes**, write to me and explain. I will stop and delete
it unless I have a compelling reason to keep it, and then I will tell you what that
is.

## This website

mikutime.link is hosted by Cloudflare, which processes your IP address and request to
deliver the pages. See
[Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/). I use no
cookies or analytics here. If you choose a language for song titles, your browser
remembers it, and it isn't sent to me.

## Changes

If I change this policy, I will update this page and the date at the top. If the bot
starts to store something new about you, this page will say so before it does.
