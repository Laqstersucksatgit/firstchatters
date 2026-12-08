# firstchatters.live

**Never miss a hello.** A free Twitch and Kick chat companion that lists every chatter in the order they first spoke this stream, so nobody gets buried in a fast chat.

🔗 **Live app:** [firstchatters.live](https://firstchatters.live)

<!-- Add a screenshot here: drag an image into this file on GitHub, then delete this line -->

## Features

- **First-message feed.** Chatters are listed by when they first spoke. Late arrivals join the feed as they show up.
- **Unseen glow.** New names glow pink until you tap ✓, and the header counts how many people you haven't greeted yet.
- **Focus on one person.** Click any name to highlight them and see only their messages.
- **👋 First-timers.** People chatting in your channel for the first time ever get a wave.
- **Badges.** Shows Streamer, Mod, VIP, Founder, Sub (with month count), Prime, Turbo and Verified badges.
- **Filters.** Show everyone, or only subs, mods and VIPs, or first-timers. Bots like Nightbot and StreamElements can be hidden.
- **Make it yours.** Choose newest or oldest on top, set how many rows show before scrolling (1 to 20), change the font size, and pick which name colors are allowed.
- **Twitch and Kick.** Flip the platform switch next to the channel box, or link straight to `?kick=yourname`.
- **Stream recap.** Pressing Clear list shows a shareable recap card (chatters, messages, first-timers, first in chat, top chatter) that you can save as an image or copy as text.
- **Themes.** Choose from 8 rainbow accent colors in dark or light mode.
- **Alerts.** Turn on an optional chime and screen flash for 👋 first-timers or for people on your own alert list.
- **Resizable and swappable.** Drag the grip to resize chat, and put the feed on either side.
- **Private by design.** No login and no server. The app only reads public chat and never posts, and your feed is saved only in your own browser.

## Quick start

1. Open [firstchatters.live](https://firstchatters.live).
2. Type your Twitch channel name and press ▶.
3. Say hi to every pink row 💜

You can also skip typing by opening `https://firstchatters.live/?channel=yourname`.

## OBS setup

**Private dock (only you see it)**
1. In OBS, open **Docks → Custom Browser Docks…**
2. Name it `First Chatters`, and paste `https://firstchatters.live/?channel=yourname` as the URL.
3. Click **Apply** and snap the panel wherever you like.

**On stream (viewers see it)**
1. Go to **Sources → + → Browser**.
2. Set the URL to `https://firstchatters.live/?channel=yourname&overlay=1`.
   `overlay=1` hides the controls and makes the background see-through.
3. Set the width to `1200` and the height to `900`, then resize it in your scene.
4. To click names or mark people seen, right-click the source and choose **Interact**.

## URL options

| Option | What it does |
| --- | --- |
| `?channel=name` | Connects to that channel automatically |
| `?kick=name` | Connects to that Kick channel automatically |
| `&overlay=1` | Gives a transparent background and hides the controls (for OBS) |

## Run it yourself

It's a single `index.html` file with no build step and no dependencies. You can download it and open it in any browser, or host it on any static host, such as Cloudflare Pages, Netlify or GitHub Pages. Kick support also needs the two small Cloudflare Pages Functions in `functions/` (a channel lookup and a read-only chat relay, because Kick's chat server only accepts connections from kick.com). Pages deploys them automatically; on other static hosts, Twitch works but Kick won't.

**Self-hosting is welcome!** You're free to host your own copy, tweak it for your community, or build on it. Just follow the MIT License below: keep the copyright notice and license text in your copy. If you find it useful, support is always appreciated 💜

## Support

Made by a streamer, for streamers. If it helps your stream, you can [buy me a coffee on Ko-fi](https://ko-fi.com/laqqy) ☕

Created by [Laqqy](https://guns.lol/laqqy).

## License

© 2026 Laqqy. Released under the [MIT License](LICENSE).

You can use, copy, modify and share this app, including in self-hosted versions, as long as the copyright notice and the license text stay with it. The software is provided as is, without warranty.

*Not affiliated with or endorsed by Twitch.*
