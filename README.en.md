<p align="center">
  <img src="extension-dist/icons/icon128.png" alt="X Follow to List" width="96">
</p>

<h1 align="center">X Follow to List</h1>

<p align="center">
  <a href="README.en.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.md">English + 中文</a>
</p>

<p align="center">
  <strong>Import a custom account list or filter your Following, then bulk add selected accounts to an X/Twitter List</strong><br>
  Free local extension for Chrome, Edge, and other Chromium browsers. No API key, no server.
</p>

## Usage demo

### 1. Get your following list

<p align="center">
  <img src="assets/demo/capture-following.gif" alt="Get your following list" width="680">
</p>

### 2. Filter accounts

<p align="center">
  <img src="assets/demo/filter-accounts.gif" alt="Filter accounts" width="360">
</p>

### 3. Add accounts to your list

<p align="center">
  <img src="assets/demo/add-to-list.gif" alt="Add accounts to your list" width="680">
</p>

## Install

> [!IMPORTANT]
> You must install this extension in Developer mode, because it is distributed through GitHub. You cannot install the ZIP file directly.

### Download the ready-to-use package

1. [Download the ZIP from the latest GitHub Release](https://github.com/DrErwin/X-Follow-to-List/releases/latest/download/X-follow-to-list.zip). The SHA-256 checksum is in the [same release](https://github.com/DrErwin/X-Follow-to-List/releases/latest/download/SHA256SUMS.txt).
2. Extract the ZIP to a permanent folder. Do not delete that folder after installation.
3. Open the extensions page of your browser:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
4. Turn on **Developer mode**.
5. Click **Load unpacked**.
6. Select the extracted folder that contains `manifest.json`.

To install from source, clone this repository. Then select the [`extension-dist`](extension-dist) folder in step 6.

## Interface language

The interface is available in English and Simplified Chinese. If you do not select a language, the extension uses the language of your browser.

1. Right-click the extension icon and select **Options**.
2. Select **English** or **中文（简体）**.
3. Reload any open X tabs to apply the change.

## Features

- Capture the accounts that load while you scroll your X Following page.
- Paste a custom account list, or import a TXT or CSV file. The list can include accounts that you do not follow.
- Filter by keywords, profile counts, location, mutual follows, and more.
- Select accounts one at a time, select all, or invert the selection. Export the selection as CSV.
- Add the selected accounts to an X List, with intervals that you set.
- Pause, resume, and retry tasks. View the task history, and export or import task snapshots.
- Keep account data, configuration, and task state in local browser storage only.
- Use the interface in English or Simplified Chinese.

## How to use

### Custom account list

1. Sign in to X.
2. After you load or refresh an X page, open the profile page of any account. Wait for the profile details to load.
3. Click the extension icon.
4. Under **Custom list**, paste usernames, `@usernames`, or X/Twitter profile links. You can also click **Import TXT / CSV**.

   ```text
   @alice, bob, https://x.com/carol
   https://twitter.com/dave
   ```

5. Expand **Custom list** and click **Parse list**.
6. Review the results in the same section, and select the accounts to add. The target List link and the import button are at the bottom of the panel.

The profile page in step 2 lets the extension learn the account lookup request from X. You do not need an API key. Separate the entries in the list with commas (English or Chinese), new lines, spaces, or semicolons.

The extension looks up accounts one at a time. It uses the intervals and batch pauses from **Pacing and recovery settings**. It reports invalid entries and accounts that are not available. By default, cached accounts appear at once, without a new lookup.

If cached accounts have missing statistics, select **Look up unknown stats for cached accounts** before you parse. Each incomplete account gets one lookup at most per run. Accounts with complete statistics are reused.

CSV files can contain a `handle`, `screen_name`, `username`, `profile_url`, or `url` column. You can import the CSV files that this extension exports. The file limit is 1 MB. Local storage holds 5,000 accounts at most.

A rate limit is a cap that X puts on requests in a period. If X rejects or rate-limits account lookups, parsing stops. The extension then saves a cooldown locally. A cooldown is a wait period before new requests. If X sends a `Retry-After` header, the extension uses it. Otherwise, it uses its standard cooldown durations.

New parsing and List imports are blocked until the cooldown ends. Accounts that were parsed successfully stay available, and a new parse of the same list skips them. List imports keep their own retry, pause, resume, and cooldown behavior.

### Following page

1. Sign in to X and open your Following page, for example `https://x.com/yourname/following`.
2. Scroll down to load the accounts that you want to manage.
3. Click the extension icon.
4. Set the filters and select the accounts.
5. Open the target X List and copy its share link into the extension.
6. Make sure that the target is correct, then start the task.

Start with a small batch and long intervals.

### Sources, statistics, and cache

- **Custom list** and **Following** are separate sections that you can collapse. Each section has its own accounts, and both use one local profile cache.
- Filters apply to the current section. Selections are shared across sections, and the import queue contains each account only once.
- Each new parse replaces the previous custom list. **Clear Custom list** and **Clear Following** remove the accounts from that section only. The profile data stays in the cache.
- When you clear a section, accounts that were selected only in that section become unselected.
- **Clear cache** removes all local account profiles, source lists, and selections. It does not change X List members, the active task, the history, or the cooldown deadlines.
- The extension asks you to confirm before it clears a section or the cache.
- The cache stays after page reloads and does not expire. It holds 5,000 profiles at most. Clearing a section does not free cache space. To reset the shared cache, use **Clear cache**.
- Accounts from older versions have no source, so they stay under **Legacy cache**. They move to the correct section when you capture or import them again.
- The extension reads both the current and the older X profile count fields. Missing statistics show as **Unknown**, not zero. Unclear zero values from the old cache also become unknown.
- An account with an unknown statistic does not match number filters for that statistic.
- When one response contains the same profile twice, the extension uses each copy to fill missing counts. Later partial responses keep the known counts.
- When you visit profiles normally, the extension updates cached accounts from the responses of X. This sends no extra requests and does not change the source of an account.
- To fill the remaining unknown counts, paste the accounts into **Custom list**. Then select **Look up unknown stats for cached accounts** and parse. This lookup uses the same intervals and cooldowns and does not clear the cache.
- If X still omits a statistic, the statistic stays unknown.

## Privacy and safety

- The developer runs no server, and the extension has no analytics, advertising, or telemetry.
- You do not need an X API key. Actions use your current X web session.
- The extension does not store or export the raw authorization and CSRF values.
- Bulk activity can trigger X rate limits or temporary restrictions. Use small batches and follow the current rules of X.
- Export a task snapshot before you clear browser data or uninstall the extension.
- Do not put passwords, cookies, authorization headers, or session tokens in a public Issue.

See the full [Privacy Policy](PRIVACY.md).

## Updating

1. Download and extract the new package.
2. Export a task snapshot.
3. Replace the files in the folder that you loaded originally.
4. Click **Reload** on the extension card.

If you load the update from a different folder, the browser can assign a new extension ID with separate local storage. Update the original folder to keep your data.

## Local checks

Run the regression tests with Node.js. The tests need no dependencies.

```sh
node --test tests/
```

## Feedback

If you find a problem, [open an Issue](https://github.com/DrErwin/X-Follow-to-List/issues/new/choose). Include your browser version, the extension version, the type of page URL, and the steps to reproduce the problem. Do not include private session information.

X Follow to List is an independent, unofficial tool. It is not affiliated with, authorized by, or endorsed by X Corp.

If the tool helps you, please give it a GitHub Star.
