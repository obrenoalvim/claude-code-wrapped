# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed

- Messages and generated tokens are no longer counted several times. Claude Code writes one line per block of a reply, and every line repeats the token count.
- Tool results no longer count as messages.
- Days active and streaks use your local date, like the peak hour already did.
- Fable has its own name in the model list, and `CLAUDE_CONFIG_DIR` is respected.
