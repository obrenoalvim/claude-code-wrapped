<div align="center">

<img src=".github/logo.svg" alt="Logo do Claude Code Wrapped" width="120" height="120">

# Claude Code Wrapped

**Seu histórico do Claude Code como um poster compartilhável no estilo Spotify Wrapped.**<br>
Sessões, uso de ferramentas, maior sequência, horário de pico e uma persona, tudo montado localmente a partir dos seus próprios transcripts. Nada é enviado.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/obrenoalvim/claude-code-wrapped?style=flat&logo=github&color=ff6b8a)](https://github.com/obrenoalvim/claude-code-wrapped/stargazers)
[![100% local](https://img.shields.io/badge/privacidade-100%25_local-34d399)](#privacidade)
[![Vite + TypeScript](https://img.shields.io/badge/Vite_%2B_TypeScript-5B5BD6?logo=vite&logoColor=white)](#stack)

[English](README.md) · **Português**

[O que você recebe](#o-que-você-recebe) · [Início rápido](#início-rápido) · [Privacidade](#privacidade) · [Stack](#stack) · [Perguntas frequentes](#perguntas-frequentes)

<img src=".github/social-preview.png" alt="claude-code-wrapped: Your Claude Code history as a poster." width="860">

</div>

---

O Claude Code Wrapped transforma seu histórico local do Claude Code num poster pronto pra compartilhar: total de sessões, uso por ferramenta, maior sequência de dias ativos, horário de pico, uma "persona" (Bash Whisperer, Night Owl, Agent Dispatcher...) e um PNG pra baixar.

## O que você recebe

- **Total de sessões** e **uso por ferramenta**
- **Maior sequência** de dias ativos e seu **horário de pico**
- Uma **persona** como "Bash Whisperer", "Night Owl" ou "Agent Dispatcher"
- Um **PNG** em retrato ou paisagem, pronto pra postar
- Interface em **inglês e português**

## Início rápido

```bash
git clone https://github.com/obrenoalvim/claude-code-wrapped.git
cd claude-code-wrapped
npm install
npm run dev
```

Abra a URL que o Vite mostrar (padrão `http://localhost:5173`). Escolha retrato ou paisagem e clique em **Baixar PNG**.

Nada pra configurar. Ele varre `~/.claude/projects/**/*.jsonl` sozinho (Windows: `%USERPROFILE%\.claude\projects`). Se você nunca usou Claude Code nessa máquina, aparece um estado vazio no lugar do poster.

Precisa de Node.js `^20.19.0` ou `>=22.12.0`, a faixa que o Vite 8 suporta.

## Privacidade

**100% local.** Lê só os arquivos `*.jsonl` que o próprio Claude Code já grava em `~/.claude/projects/` na sua máquina, agrega tudo num middleware pequeno do servidor de dev do Vite, e desenha o poster no navegador com Canvas2D. Nada é enviado pra fora, sem conta, sem chamada de rede pros seus dados. Tire o cabo de rede e continua funcionando.

### O que ele lê, exatamente

Só os arquivos de transcript de sessão de primeiro nível por projeto (`~/.claude/projects/<projeto>/<session-id>.jsonl`), não a subpasta `subagents/`, pra não contar tool call em dobro. Por linha, olha: timestamp, id de sessão, diretório de trabalho, papel da mensagem, número de tokens, e nome dos blocos `tool_use`. Nunca lê o texto das mensagens, conteúdo de arquivo ou prompts. Só os campos estruturais e metadados que a contagem precisa.

## Stack

Vite + TypeScript puro, Canvas2D pra desenhar (sem biblioteca de gráficos ou canvas), zero dependências em runtime. O renderizador do poster segue a mesma estrutura do [spoti-paper](https://github.com/obrenoalvim/spoti-paper) (layout guiado por config + um módulo estilo `CanvasRenderer`). Se você já usou esse repo, este vai parecer familiar.

`npm run build` checa os tipos com `tsc` e gera um `dist/` estático. A API de varredura local só existe no **servidor de dev** do Vite (`npm run dev`). Um build estático não tem servidor pra varrer seu sistema de arquivos, então o `dev` é o jeito pretendido de rodar.

---

## Perguntas frequentes

**Ele envia minhas sessões ou prompts?**
Não. Ele nunca lê o texto das mensagens, o conteúdo de arquivos nem prompts, e não faz chamada de rede com seus dados.

**Por que rodo um servidor de dev em vez de abrir um site?**
A varredura de `~/.claude/projects` roda num middleware do servidor de dev do Vite. Uma página hospedada não consegue ler seu sistema de arquivos, e é por isso também que nada sai da sua máquina.

**Por que aparece um estado vazio?**
A varredura não achou transcripts. Use o Claude Code nessa máquina primeiro e recarregue.

## Mais do mesmo autor

- [**claude-terminal-hub**](https://github.com/obrenoalvim/claude-terminal-hub): app desktop que lista suas sessões do Claude Code e retoma em até quatro painéis de terminal.
- [**claude-usage-tray**](https://github.com/obrenoalvim/claude-usage-tray): ícone na bandeja do Windows com o uso de 5 horas do Claude Code.
- [**zero-drift**](https://github.com/obrenoalvim/zero-drift): skill que mantém sessões longas ancoradas.

## Sem afiliação

Feito por fã, não-oficial. Sem afiliação ou endosso da Anthropic. "Claude Code" é produto da Anthropic; isso aqui é só um brinquedo de estatística local pra quem usa bastante. Fiz pra ver meus próprios números. Achei que mais gente ia querer ver os deles também.

## Contribuindo

Bug, ideia ou uma persona pra adicionar? Abra uma issue ou um PR. Veja o [CONTRIBUTING.pt-BR.md](CONTRIBUTING.pt-BR.md) e o [changelog](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE).

---

<div align="center">

Se você fez um poster que gostou, uma ⭐ ajuda outras pessoas que usam Claude Code a encontrar o projeto.

<sub>**Tópicos:** claude-code · claude · wrapped · year-in-review · usage-stats · analytics · developer-tools · local-first · privacy · canvas · typescript · vite</sub>

</div>
