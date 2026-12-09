# Release validation checklist

Record app version, webOS model/version, TVHeadend version, stream profile, connection type, Timeshift configuration and observed results. Syntax/build checks do not replace device tests.

## Maintainer hardware acceptance – 2026-12-09

- [x] Extended everyday use on the maintainer's LG webOS 3.x television accepted for the first stable release, based on the maintainer's report that Veylo runs very well in regular use.

This is overall practical acceptance, not a claim that every individual failure scenario below was separately executed on the final 1.0.0 package. The detailed checklist remains reusable for other models, future regressions and targeted tests. No additional TV purchase is required for the initial release. See the [compatibility matrix](compatibility.md) for verified and unverified platforms.

## Build and installation

- [ ] Run the local build or GitHub Build IPK workflow.
- [ ] Verify matching app and service versions and both package IDs.
- [ ] Install on the TV, launch with remembered login and verify the last channel.
- [ ] Verify a fresh setup or clean device without remembered settings.

## Live TV and remote navigation

- [ ] Play HD and SD channels over HTTP and HTSP; verify picture and sound.
- [ ] Switch channels through the channel list, categories, favourites and numeric entry; confirm CH+/CH- do not change channels (reserved for Timeshift navigation).
- [ ] Check prewarming and subscription release without exhausting tuners.
- [ ] Test OK, Back, arrow keys and scrolling in channel list, OSD, EPG, Discover, recordings and settings.
- [ ] Verify light/dark theme, German/English, optional diagnostics and readable focus indicators.
- [ ] Check channel logo fallback and current/next programme information.

## EPG, Discover and recordings

- [ ] Browse the EPG and programme detail view; search programmes and alternative airings.
- [ ] Create, inspect and cancel a test recording and series rule; check padding.
- [ ] Play a completed recording, pause, seek and resume from a saved position.
- [ ] Check TMDB enabled/disabled, missing artwork and manual matching.

## Audio, DVB subtitles and Timeshift

- [ ] Select an alternate audio track and verify preferred language/format fallback.
- [ ] Toggle DVB subtitles, verify persistent visibility across channel changes, check Timeshift alignment and verify no unnecessary restart for the prepared track. Broadcast-specific timing variance is a documented limitation, not a release blocker by itself.
- [ ] With Timeshift enabled, pause 30 seconds, resume, seek backwards/forwards and return to live.
- [ ] Repeat with DVB subtitles enabled and check picture, sound and subtitle alignment.
- [ ] Test long pause and buffer limits. Compare RAM-only and mixed/disk-backed storage separately.

## Recovery and endurance

- [ ] Interrupt LAN connectivity briefly and verify reconnect.
- [ ] Restart TVHeadend during live playback and during a Timeshift pause; verify recovery and lost-buffer notice.
- [ ] Test unavailable tuner and automatic reconnection disabled.
- [ ] Suspend/reopen the app and confirm subscriptions are released and live TV restored.
- [ ] Run several hours with repeated channel changes; check responsiveness, memory if available and server subscriptions.

## Troubleshooting

Enable Settings → Advanced → Show diagnostic tools. Open playback options for stream diagnostics and Settings → Diagnostics for logs and performance statistics. Record TVH queue bytes and B/P/I drops, local queue peak, HTTP drain, socket pauses, clock gaps and subtitle counters as relevant. Requested queue depth is a configuration value, not actual utilization.

For Timeshift-only stutter, test RAM-only storage before modifying client buffer settings. For black screen, compare HTTP and HTSP, check codecs and profile pass, account permissions and server subscriptions. Never publish credentials, stream tickets, API keys or private network details in bug reports.

For development, `ares-inspect --device LG-TV --app com.veylo.tv` can be used if supported by the installed CLI and device. Logs and hardware results should accompany reproducible issues.

## Final release gate

- [ ] Verify all regression checks and ES5 validation in the local build and GitHub Actions; confirm app, HTSP service and UI version markers match.
- [ ] Run secret scan of tracked history and working tree; review dependencies and licence decision.
- [ ] Test LIST on the development TV (1056), Magic Remote pointer transitions, top channel navigation and conventional media keys where available.
- [ ] Test explicit text editing, shared selection dialogs in wizard/settings/timer, and date picker at month/year boundaries.
- [ ] Test recording padding, optional series checkbox, series rule deletion and completed recording artwork.
- [ ] Test cache/reset and first setup on an expendable configuration.
- [ ] Test in-app update from an older numeric version to the candidate using release assets, including countdown, manual reopen and live playback.
- [ ] Confirm sustained playback, Timeshift, repeated switching and resource release over several hours.
- [ ] Document failures and supported hardware; do not mark untested devices supported.
- [ ] Confirm final release IPK and checksum, tag/commit alignment and release notes.
