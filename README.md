# Copilot Podcast Downloader

A static GitHub Pages utility that turns a Microsoft Copilot podcast share URL into the public Copilot audio proxy URL.

## How it works

For a share URL like:

```text
https://copilot.microsoft.com/shares/podcasts/mWUcRBf65byF5LrswsdyG
```

the app extracts the share id and builds:

```text
https://copilot.microsoft.com/c/api/sharing/podcasts/mWUcRBf65byF5LrswsdyG/Files/audio.mp3
```

That URL can be opened in the browser, copied, or downloaded with the generated `curl.exe` command.

## Static hosting

This repo is intentionally no-build:

- `index.html`
- `styles.css`
- `app.js`
- `.nojekyll`

Enable GitHub Pages for the repository root to publish it.

## Limitations

Copilot's JSON metadata endpoint is readable from command-line tools, but it does not expose browser CORS headers for a GitHub Pages origin. Because of that, this static app derives the expected audio proxy URL from the share id instead of fetching the JSON in browser JavaScript.

The browser may open the MP3 in a player instead of saving it. The generated `curl.exe` command is the reliable direct-download path.
