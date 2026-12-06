# BC Chat Archive

Version **0.4.1**. A standalone local chat history addon for Bondage Club. FUSAM is optional.

[Open the installation page](https://sukiademon.github.io/bc-chat-archive/) · [Download the JavaScript](https://sukiademon.github.io/bc-chat-archive/chat-archive.js)

## Install

1. Open Bondage Club and sign in.
2. If you use FUSAM or other addons, let them finish loading. They are not required.
3. Open the browser's developer console on the **game tab** and paste:

```js
(function () {
    'use strict';
    var script = document.createElement('script');
    script.src = 'https://sukiademon.github.io/bc-chat-archive/chat-archive.js?t=' + Date.now();
    document.head.appendChild(script);
})();
```

Open your own character's information/profile menu and choose **Chat Archive**.
Recording starts when the addon loads; the archive window can stay closed.
Reload the addon after refreshing the game page. Saved history remains in the browser.
No Node.js, local server or additional downloads are required by users.

## Features

- Save newly displayed chat, whispers, emotes, actions and system messages.
- Browse room cards and visits; opening a room loads its newest 100 messages.
- Scroll upward to load older messages without loading the complete archive at once.
- Search the selected room's complete saved history, including unloaded messages.
- Use date/visit filters and the game's current chat theme and display preferences.
- See a subtle full date next to each message's clock.
- Export matching messages as HTML, JSON or TXT. HTML keeps the native chat style.
- Enter **Download logs** selection mode to select multiple room cards.
- Download selected rooms, the current page session, or every saved room as one ZIP.
- Pause recording, choose Forever / 30 days / 90 days retention, or delete history.
- Request persistent storage to reduce the risk of automatic browser eviction.

## Local storage and privacy

**Chat is stored only in this browser profile on this device.** Nothing is uploaded
or synced to GitHub, the addon author, or another computer. GitHub Pages serves
only the public addon code. The game continues its normal network traffic.

- Private/incognito data is temporary and is normally removed when all private
  windows close. Download important logs as HTML, JSON or TXT before closing.
- Clearing site data or removing the browser profile deletes the archive.
- Persistent storage does not prevent manual deletion or make incognito data permanent.
- Account numbers separate archive views. Stored messages are **not encrypted**:
  someone with access to the browser profile can inspect its local database.
- The addon records only messages received and displayed while it runs. It cannot
  recover conversations from before installation, closed tabs or other computers.

## Downloads

For one room, use **Export matching history: HTML / JSON / TXT** after selecting it.
Exports include all matching saved messages, not only the currently loaded page.

For several rooms, choose **Download logs**, click cards to select them, select a
format, then **Download selected**. The session/all-room buttons are visible in
this mode as well. **Exit download mode** returns to ordinary room browsing.

- Selected/all-room ZIPs contain each room's full saved history.
- This session includes only messages since the current game page was opened.
- ZIPs contain one file per room and only the current account's history.
- ZIP packaging uses STORE (no compression); it is not encryption.
- Large exports can use temporary memory; use smaller room selections if necessary.
- JSON import is not currently included.

## Console helpers

```js
BCChatArchive.open();
BCChatArchive.getStatus();
await BCChatArchive.flush();
await BCChatArchive.unload();
```
