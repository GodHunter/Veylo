# Architecture and development

## Components

| Path | Responsibility |
|---|---|
| src/app.js | TVHeadend API, UI, remote navigation, playback lifecycle, EPG, DVR, caches and recovery |
| src/index.html / style.css | Views and themes |
| src/i18n.js / locales | Localization |
| src/dvb-renderer.js | Canvas bitmap subtitle presentation and media-clock scheduling |
| service/index.js | Private Luna service operation dispatch |
| service/codec.js | HTSP message framing |
| service/probe.js / sync.js / warm.js | HTSP diagnostics, synchronization and legacy warm service operations |
| service/playback.js | HTSP subscriptions, prewarm, loopback HTTP output, Timeshift control and backpressure |
| service/tsmux.js | MPEG-TS remuxing |
| service/dvbsub.js | DVB bitmap decoding and bounded display-set storage |
| tools/check-es5.js | Frontend and inline HTML ES5 syntax validation |
| build.ps1 / .github/workflows/build-ipk.yml | Windows and CI packaging |

## Playback paths

HTTP playback uses a TVHeadend stream URL and the native video element. HTSP playback receives stream packets through the bundled service, remuxes them into MPEG-TS and serves the native player over loopback HTTP. The DVB renderer receives decoded bitmap snapshots via the private Luna service and schedules them against the media clock. Timeshift control and storage are handled by TVHeadend; the client manages the session and native player.

## Compatibility

Keep frontend code ES5-compatible for Chromium 38. Avoid newer syntax, unsupported CSS layout features and unsupported browser APIs. Check feature availability and use fallbacks. Service JavaScript must also remain compatible with the legacy webOS Node runtime; modern Node syntax checks do not establish that compatibility.

## Release procedure

1. Update app and service versions together.
2. Update the changelog and relevant documentation.
3. Run frontend ES5 and service syntax checks, then package both directories.
4. Inspect the package for the HTSP service and test the IPK on hardware.
5. Complete the release checklist before tagging or publishing a stable release.

The current codebase is intentionally framework-free. Avoid broad refactors during release stabilization. Legacy service operations should not be removed without checking callers and compatibility.
