# Veylo

Local-first live TV for webOS, powered by TVHeadend.

## 0.1.0 — Playback lab

A framework-free ES5 application targeting Chromium 38 (webOS 3). The first milestone tests TVHeadend HTTP streams using the native video element, before building a full EPG and DVR interface.

See the build and test instructions in `docs/testing.md`.

## Build compatibility

`build.ps1` checks frontend JavaScript and inline HTML scripts with Acorn in ES5 mode before packaging. The first build installs the pinned build-only parser using npm; no parser is shipped to the television. The check covers syntax, not native webOS API compatibility.
