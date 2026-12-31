<div align="center">

<img src=".github/logo.svg" alt="Claude Code Wrapped logo" width="120" height="120">

# Claude Code Wrapped

**Your Claude Code history as a shareable, Spotify-Wrapped-style poster.**<br>
Sessions, tool calls, longest streak, peak coding hour and a persona label, built locally from your own transcripts. Nothing is uploaded.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/obrenoalvim/claude-code-wrapped?style=flat&logo=github&color=ff6b8a)](https://github.com/obrenoalvim/claude-code-wrapped/stargazers)
[![100% local](https://img.shields.io/badge/privacy-100%25_local-34d399)](#privacy)
[![Vite + TypeScript](https://img.shields.io/badge/Vite_%2B_TypeScript-5B5BD6?logo=vite&logoColor=white)](#stack)

**English** · [Português](README.pt.md)

[What you get](#what-you-get) · [Quick start](#quick-start) · [Privacy](#privacy) · [Stack](#stack) · [FAQ](#faq)

<img src=".github/social-preview.png" alt="claude-code-wrapped: Your Claude Code history as a poster." width="860">

</div>

---

Claude Code Wrapped turns your local Claude Code session history into a poster you can post: total sessions, tool-call breakdown, longest streak, peak coding hour, a persona label ("Bash Whisperer", "Night Owl", "Agent Dispatcher"...), plus a PNG you can download.

## What you get

- **Total sessions** and a **tool-call breakdown**
- **Longest streak** of active days and your **peak coding hour**
- A **persona label** such as "Bash Whisperer", "Night Owl" or "Agent Dispatcher"
- A **PNG** in portrait or landscape, ready to post
- An **English and Portuguese** interface

## Quick start

```bash
git clone https://github.com/obrenoalvim/claude-code-wrapped.git
cd claude-code-wrapped
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). Pick portrait or landscape, then **Download PNG**.

Nothing to configure. It scans `~/.claude/projects/**/*.jsonl` (Windows: `%USERPROFILE%\.claude\projects`) automatically. If you've never used Claude Code on this machine, you'll see an empty state instead of a poster.

Needs Node.js `^20.19.0` or `>=22.12.0`, the range Vite 8 supports.

## Privacy

**100% local.** It reads only the `*.jsonl` transcript files Claude Code already writes to `~/.claude/projects/` on your own machine, aggregates them in a small Vite dev-server middleware, and renders the poster in your browser with Canvas2D. Nothing is uploaded, no account, no network calls for your data. Unplug your network and it still works.

### What it reads, exactly

Only the top-level session transcript files per project (`~/.claude/projects/<project>/<session-id>.jsonl`), not the `subagents/` subfolder, to avoid double-counting tool calls that already belong to a parent session. Per line it looks at: timestamp, session id, working directory, message role, token usage numbers, and `tool_use` block names. It never reads message text content, file contents, or prompts. Only structural/metadata fields needed for counts.

## Stack

Vite + vanilla TypeScript, Canvas2D for rendering (no charting/canvas library), zero runtime dependencies. The poster renderer is structured the same way as [spoti-paper](https://github.com/obrenoalvim/spoti-paper) (config-driven layout + a `CanvasRenderer`-style module). If you've used that repo, this one will look familiar.

`npm run build` type-checks with `tsc` and produces a static `dist/`. The local-scan API only exists in Vite's **dev server** (`npm run dev`). A static build has no server to scan your filesystem from, so `dev` is the intended way to run this tool.

---

## FAQ

**Does it upload my sessions or prompts?**
No. It never reads message text, file contents or prompts, and it makes no network calls with your data.

**Why do I run a dev server instead of opening a website?**
The scan of `~/.claude/projects` runs in a Vite dev-server middleware. A hosted page cannot read your filesystem, and that is also why nothing leaves your machine.

**Why do I see an empty state?**
The scan found no transcripts. Use Claude Code on this machine first, then reload.

## More from the same author

- [**claude-terminal-hub**](https://github.com/obrenoalvim/claude-terminal-hub): a desktop app that lists your Claude Code sessions and resumes them in up to four terminal panes.
- [**claude-usage-tray**](https://github.com/obrenoalvim/claude-usage-tray): a Windows tray icon with your Claude Code 5-hour usage.
- [**zero-drift**](https://github.com/obrenoalvim/zero-drift): a skill that keeps long sessions grounded.

## Not affiliated

Fan-made, unofficial. Not affiliated with or endorsed by Anthropic. "Claude Code" is Anthropic's product; this is just a local stats toy for people who use it a lot. I built it to see my own numbers. Figured other people would want to see theirs too.

## Contributing

Bug, idea or a persona label to add? Open an issue or a PR. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## License

MIT, see [LICENSE](LICENSE).

---

<div align="center">

If you made a poster you like, a ⭐ helps other Claude Code users find the project.

<sub>**Topics:** claude-code · claude · wrapped · year-in-review · usage-stats · analytics · developer-tools · local-first · privacy · canvas · typescript · vite</sub>

</div>
