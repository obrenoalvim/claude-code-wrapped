# claude-code-wrapped

🇧🇷 [Leia em português abaixo](#-português)

## About

Turns your local Claude Code session history into a shareable, Spotify-Wrapped-style poster: total sessions, tool-call breakdown, longest streak, peak coding hour, a persona label ("Bash Whisperer", "Night Owl", "Agent Dispatcher"...), plus a PNG you can post.

**100% local.** It reads only the `*.jsonl` transcript files Claude Code already writes to `~/.claude/projects/` on your own machine, aggregates them in a small Vite dev-server middleware, and renders the poster in your browser with Canvas2D. Nothing is uploaded, no account, no network calls for your data. Unplug your network and it still works.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). Pick portrait or landscape, then **Download PNG**.

Nothing to configure. It scans `~/.claude/projects/**/*.jsonl` (Windows: `%USERPROFILE%\.claude\projects`) automatically. If you've never used Claude Code on this machine, you'll see an empty state instead of a poster.

## What it reads, exactly

Only the top-level session transcript files per project (`~/.claude/projects/<project>/<session-id>.jsonl`), not the `subagents/` subfolder, to avoid double-counting tool calls that already belong to a parent session. Per line it looks at: timestamp, session id, working directory, message role, token usage numbers, and `tool_use` block names. It never reads message text content, file contents, or prompts. Only structural/metadata fields needed for counts.

## Stack

Vite + vanilla TypeScript, Canvas2D for rendering (no charting/canvas library), zero runtime dependencies. The poster renderer is structured the same way as [spoti-paper](https://github.com/obrenoalvim/spoti-paper) (config-driven layout + a `CanvasRenderer`-style module). If you've used that repo, this one will look familiar.

`npm run build` type-checks with `tsc` and produces a static `dist/`. Note the local-scan API only exists in Vite's **dev server** (`npm run dev`). A static build has no server to scan your filesystem from, so `dev` is the intended way to run this tool.

## Not affiliated

Fan-made, unofficial. Not affiliated with or endorsed by Anthropic. "Claude Code" is Anthropic's product; this is just a local stats toy for people who use it a lot. I built it to see my own numbers. Figured other people would want to see theirs too.

## License

MIT, see [LICENSE](LICENSE).

---

## 🇧🇷 Português

### Sobre

Transforma seu histórico local do Claude Code num poster estilo Spotify Wrapped, pronto pra compartilhar: total de sessões, uso por ferramenta, maior sequência de dias ativos, horário de pico, uma "persona" (Bash Whisperer, Night Owl, Agent Dispatcher...), mais um PNG pra postar.

**100% local.** Lê só os arquivos `*.jsonl` que o próprio Claude Code já grava em `~/.claude/projects/` na sua máquina, agrega tudo num middleware pequeno do servidor de dev do Vite, e desenha o poster no navegador com Canvas2D. Nada é enviado pra fora, sem conta, sem chamada de rede pros seus dados.

### Rodar

```bash
npm install
npm run dev
```

Abre a URL que o Vite mostrar (padrão `http://localhost:5173`). Escolhe retrato ou paisagem, depois **Download PNG**.

Nada pra configurar. Ele varre `~/.claude/projects/**/*.jsonl` sozinho (Windows: `%USERPROFILE%\.claude\projects`). Se você nunca usou Claude Code nessa máquina, aparece um estado vazio no lugar do poster.

### O que ele lê, exatamente

Só os arquivos de transcript de sessão de primeiro nível por projeto (`~/.claude/projects/<projeto>/<session-id>.jsonl`), não a subpasta `subagents/`, pra não contar tool call em dobro. Por linha, olha: timestamp, id de sessão, diretório de trabalho, papel da mensagem, número de tokens, e nome dos blocos `tool_use`. Nunca lê o texto das mensagens, conteúdo de arquivo ou prompts. Só os campos estruturais/metadados que a contagem precisa.

### Não afiliado

Feito por fã, não-oficial. Sem afiliação ou endosso da Anthropic. "Claude Code" é produto da Anthropic; isso aqui é só um brinquedo de estatística local pra quem usa bastante. Fiz pra ver meus próprios números. Achei que mais gente ia querer ver os deles também.

### Licença

MIT, veja [LICENSE](LICENSE).
