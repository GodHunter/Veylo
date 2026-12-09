## 1.0.0 – First stable release

- Consolidate the tested live TV, HTSP, Timeshift, DVB subtitles, EPG, Discover and DVR features into the first stable release.
- License original Veylo code under GPL-3.0-only; stage license and third-party notices in the application and service package.
- Document webOS 3.x hardware acceptance, unverified newer platforms and community compatibility reporting.
- Add local emulator/simulator launch checks and strengthen CI package/version/checksum checks.
- See [release notes](docs/release-1.0.0.md) for highlights, setup and known limitations.

## 0.99.48 – Remove temporary subtitle experiments

- Remove experimental in-band ID3 metadata and synthetic cue probe from app and service.
- Remove temporary captured-bitmap and canvas display tests; retain read-only stream and subtitle diagnostics.
- Preserve the tested DVB presentation timing, decoder, queue safeguards, and Timeshift behavior. Reference-stream tests showed a small technical lead; variable broadcast subtitle timing remains uncorrected by design.

## 0.99.47 – Experimental in-band ID3 clock probe

- Add a session-only diagnostic switch that restarts HTSP with an experimental timed ID3 metadata PID and PTS markers.
- Inspect native metadata tracks and report marker counts and cue-to-mux clock mapping when exposed by the device.
- Default off; disable prewarm promotion for the experimental stream. No automatic subtitle timing correction yet.

## 0.99.46 – Native media clock capability probe

- Inspect native text tracks and video frame callback availability on the device.
- Add an optional hidden metadata cue probe to measure native cue dispatch relative to HTML media time. No transport modification or subtitle offset.
- Reset the probe on timeline changes; retain existing DVB rendering and Timeshift behavior.
- A synthetic cue only verifies the browser cue scheduler, not in-band MPEG-TS metadata support or actual video presentation time.

## 0.99.45 – Subtitle timeline investigation and queue safeguards

- Expose native player current time, seekable/buffered ranges, decoded frame count and mux timestamp origin for device-side comparison.
- Stop rejecting unread subtitle frames solely by wall-clock age when player position is available; prevent stale snapshot replay and sort queued display sets by PTS.
- No speculative clock offset or changes to audio/video playback. Device measurements required to establish native presentation clock mapping.

## 0.99.44 – Subtitle synchronization diagnostics

- Expose per-session subtitle rendering lateness, first advancing player position, bridge round-trip, frame age, renderer cost and mux video/subtitle clocks in playback diagnostics.
- No timing offset or playback behavior changes; retain existing prewarming safeguard.

## 0.99.43 – DVB startup and frame catch-up

- Explicitly load native HTSP video when subtitles are enabled, including when experimental player optimization is selected.
- Pass the advancing native player position to subtitle snapshot requests and prefer the newest due display set over older queued sets.
- Drop expired display sets instead of rendering them late.
- Retain previous prewarming safeguard pending device verification. No fixed synchronization offset.

## 0.99.42 – Subtitle synchronization safeguard

- Temporarily bypass HTSP prewarming when persistent subtitles are enabled, avoiding potentially mismatched time origins after warm GOP trimming.
- Reset the DVB presentation timeline immediately when stopping/replacing an HTSP session.
- Preserve global subtitle preferences, cold HTSP tuning, Timeshift and prewarming with subtitles disabled.
- Device verification required; the precise cause of reported lag is not yet confirmed.

## 0.99.41 – Persistent subtitles and accessibility

- Separate global DVB subtitle visibility from preferred language; persist activation across channel changes and restarts.
- Allow optional alternative language display, preserve explicit per-channel track selection and existing DVB rendering.
- Add first-setup activation and migrate existing preferred subtitle settings.
- Add visibility regression coverage.

## 0.99.40 – Release documentation and feature freeze

- Refresh quick start, setup, remote controls, recording, recovery and update documentation.
- Add release procedure and final validation checklist.
- No functional playback or UI changes.

## 0.99.39 – Timer date/time picker and recording artwork

- Replace manual timer date and time inputs with a dedicated remote-controlled picker; preserve validated internal date/time values and local TV time.
- Normalize DVR metadata for TMDB artwork, matching and detail lookups; allow title-based search for recordings without reliable programme genres.
- Retain native artwork/channel fallback and existing TMDB cache and settings; no artwork for series rules.
- Add date picker boundary regression coverage.

## 0.99.38 – Startup DOM ordering fix

- Move shared selection and series deletion dialogs before app script execution so synchronous event bindings find their elements.
- Add regression check for static click bindings and shared dialog placement before app initialization.

## 0.99.37 – Shared dropdowns and series rule management

- Reuse the remote-friendly selection dialog for all visible selects, including manual recording channel and setup wizard. Keep the hidden playback channel selector internal.
- Place manual timer confirmation and Back side by side.
- Replace series rule hero/cards with a compact management list showing channel, state and recording padding.
- Add explicit series rule deletion confirmation with Cancel focused by default; retain enable/disable and padding management.

## 0.99.36 – Remote-friendly text entry

- Make text, password and numeric fields read-only during remote navigation; OK or pointer click activates editing, Back/OK exits and focus loss relocks the field.
- Apply to settings, setup wizard, recording options, manual timers, search and artwork matching. Preserve checkbox and select navigation.
- Remove redundant manual timer shortcut from programme actions; retain manual timer creation in the scheduled recordings library.

## 0.99.35 – Unified recording options

- Keep programme details visible behind recording options and navigate numeric fields with Up/Down instead of changing values.
- Offer optional series recording in the same dialog, unchecked by default; remove separate series actions and genre heuristics from recording eligibility.
- Use existing TVHeadend series links when available, otherwise exact-title matching on the selected channel, with an explicit explanation.
- Retain final confirmation, validation, duplicate safeguards and existing recording management.

## 0.99.34 – EPG density and recording confirmation

- Increase programme guide pages from seven to nine channels without reducing row height.
- Open pre/post recording settings directly from single and series recording actions; submit only from the final recording button.
- Remove redundant advanced options from programme actions, preserve existing recording management and manual timer options.
- Prevent asynchronous guide updates from stealing focus from recording dialogs.

## 0.99.33 – Channel list layout correction

- Anchor both category chevrons to opposite edges independently of legacy table layout.
- Extend the channel list toward the bottom of the viewport and anchor remote hints below it.

## 0.99.32 – Category arrows

- Use explicit left/right SVG chevrons and center both category controls symmetrically. Preserve category switching and remote navigation.

## 0.99.31 – LIST key correction

- Map LIST to key code 1056 and ignore 1537, including ambiguous named events. Keep other navigation and diagnostics unchanged.

## 0.99.30 – Remote pointer transition and LIST diagnostics

- Keep pointer-mode events separate from media actions and prioritize arrow/OK/back key codes over ambiguous named events.
- Debounce repeated LIST presses and guard menu opening against immediate duplicate Back and video-click events.
- Recover channel-menu focus when the pointer leaves focus outside the menu.
- Extend remote diagnostics with a rolling keydown/keyup history and add regression coverage.

## 0.99.29 – Channel navigation and LIST key

- Add the confirmed LG LIST key code 1537.
- Move EPG, Discover, recordings and settings to a fixed four-icon navigation bar above the channel list.
- Use horizontal arrows for menu navigation when focused on the bar and for categories when focused on channels; move upward from the first channel to the bar and downward back to channels.
- Remove the temporary setup preview and explicit exit controls from Advanced settings; retain normal lifecycle resource cleanup and the recovery setup wizard.

## 0.99.28 – Conventional remote support

- Add context-aware physical Play, Pause, Stop, Rewind and Fast-forward handling alongside existing Magic Remote navigation.
- Recognize named channel-list, DVR and live-TV events where the platform delivers them; retain existing colour, channel and navigation shortcuts.
- Keep recording Play/Pause idempotent and Stop local to playback; preserve recording confirmation.
- Add a remote event tester in diagnostic logs and regression coverage for key mapping.

## 0.99.27 – Release UI and UX polish

- Refine settings cards, focus states, primary/destructive actions and recovery icons for both themes.
- Present installed and available update versions side by side; distinguish incomplete release assets and remove obsolete update hint.
- Keep focused controls visible while navigating long settings and wizard pages; allow leaving release notes/logs at scroll boundaries.
- Improve wizard selection controls, translated labels and actual support version display.
- Keep playback, timeshift, updater and reset service implementations unchanged.

## 0.99.26 – Technical release audit and hardening

- Tighten server origin and authenticated artwork URL validation; keep external artwork unauthenticated.
- Pause artwork/metadata queues during reset and restore suspended playback on cancellation after a failed reset.
- Support remembered anonymous TVHeadend connections and startup retry.
- Harden malformed release metadata, IPK archive length and invalid probe port handling; clean up failed temporary writes.
- Extend regression tests and document release audit findings and outstanding validation.

## 0.99.25 – Local recovery and reset

- Add cache clearing, preference reset, setup reconfiguration and factory reset to Advanced settings.
- Confirm destructive local operations with default focus on Cancel. Preserve server-side recordings and schedules.
- Clear persistent artwork cache transactionally before local reset and reload. Keep credentials, favourites and playback positions for preference reset.
- Allow setup reconfiguration without deleting the current connection before completion.

## 0.99.24 – First setup wizard

- Add a five-step fullscreen setup wizard for new installations: language, server, connection checks, personalization and completion.
- Preserve existing configurations and startup recovery; add non-saving wizard preview in Advanced settings for testing.
- Check channel access, HTSP, EPG and recording read access; allow HTTP fallback and optional metadata features.
- Persist custom HTSP port; retain existing playback and updater implementation.

## 0.99.23 – Fullscreen update countdown test

- Version-only test release for the verified-package fullscreen notice and installation countdown introduced in 0.99.22.

## 0.99.22 – Fullscreen update installation notice

- Show a fullscreen verified-package notice with a 5-to-0 countdown before requesting installation.
- Require explicit commit from the app after verification; expire uncommitted packages after two minutes.
- Remove experimental automatic relaunch; explain manual reopening and remove the test label.
- Preserve the existing HTSP and application exit implementation.

## 0.99.21 – Automatic update relaunch test

- Version-only test release for the isolated automatic relaunch implementation in 0.99.20.
- No playback, HTSP, timeshift or application exit changes.

## 0.99.20 – Experimental automatic update relaunch

- Request application launch immediately after confirmed installation success, without changing the HTSP service entry point or application exit routine.
- Preserve manual launch fallback and distinguish accepted launch requests from installation success.
- Ignore duplicate terminal installer responses and add relaunch regression coverage.

## 0.99.19 – Self-update regression test

- Version-only test release to verify the proven self-updater alongside the restored application exit and extended ES5 build validation in 0.99.18.
- Automatic update relaunch remains disabled.

## 0.99.18 – Safe application exit and service syntax validation

- Restore the exit action using existing HTSP operations only, with bounded sequential cleanup and no new service handlers.
- Validate application and first-party service JavaScript using strict ES5 parsing before packaging.
- Keep the proven updater unchanged; automatic update relaunch remains disabled.

## 0.99.17 – HTSP service recovery

- Restore the known working 0.99.14 application and service implementation, retaining the current build and TLS trust store.
- Temporarily withdraw experimental automatic relaunch and explicit exit changes after a legacy webOS service startup regression.

## 0.99.16 – Update relaunch test

- Version-only test release for automatic application relaunch after a confirmed update in 0.99.15.

## 0.99.15 – Update relaunch and application exit

- Attempt to relaunch Veylo after confirmed installer success; manual launch remains the fallback if webOS terminates the service.
- Clarify installation progress and possible application closure.
- Add an Advanced settings exit action that releases live playback, timeshift, warm streams and synchronization without stopping server recordings.
- No television power-on autostart or root requirement.

## 0.99.14 – TLS updater test

- Version-only test release for the bundled CA trust store in 0.99.13.

## 0.99.13 – Legacy TLS trust store

- Bundle the build-time Node.js Mozilla root certificates for update HTTPS requests, including redirects. Keep TLS verification enabled.
- Include the failing hostname and TLS error code in update diagnostics.
- Generate the CA bundle before tests and packaging in local and CI builds.

## 0.99.12 – Legacy updater test

- Version-only test release for the legacy HTTPS fix in 0.99.11.

## 0.99.11 – Legacy updater compatibility

- Use legacy Node.js HTTPS options/callback signature, including redirects.
- Release update lock on synchronous request errors and report the failure.
- Add updater regression coverage and explicit checksum creation/verification during local builds.

## 0.99.10 – Software update test

- Version-only test release for the experimental self-updater and automated release assets.

## 0.99.9 – Update diagnostics and release automation

- Isolate update Luna calls and expose raw service failures and installer status.
- Generate SHA256 and publish release assets through GitHub Actions.

## 0.99.5 – Release candidate cleanup

- Withdraw experimental internal and external YouTube trailers until reliable playback is available. Stop fetching trailer metadata.
- Schedule single and series recordings immediately on selection, preserving duplicate checks, in-flight protection and padding. Destructive actions still require confirmation.

## 0.99.5 – Initial connection recovery

- Restore automatic initial connection retry for remembered credentials and transient network failures, including recovery across app visibility changes.
- Present initial connection failure and retry countdown in a centered full-screen status view; preserve compact recovery notices during live playback.
- Retain manual settings access and existing first-run behavior.

## 0.99.4 – Initial connection feedback

- Show a readable localized error on the existing server settings page when the initial channel request fails.
- Focus Connect for manual retry. Keep successful startup, first-run flow and playback unchanged; no new timers.

## 0.99.3 – Startup regression isolation

- Restore the RC2 frontend before the initial connection retry and first-run changes to isolate the reported indefinite loading screen.
- Retain support and funding features. Initial connection retry and welcome panel temporarily withdrawn pending device verification.
- Bump package version to distinguish installed builds.

## 0.99.2 – Veylo 1.0 Release Candidate 2

- Add a voluntary project support section in settings and README.
- Configure GitHub funding links for PayPal with Veylo as the contribution purpose.
- Keep all app features free and avoid startup prompts or payment integrations.

## 0.99.1 – Veylo 1.0 Release Candidate 1

- Add a dedicated, always visible Support settings page with GitHub repository and issue links, version and privacy guidance in German and English.
- Launch the TV browser on request; retain a readable URL if launch fails.
- Add five synthetic HTSP codec, MPEG-TS and DVB decoder regression tests to Windows and GitHub builds.
- Use a numeric pre-release package version below 1.0.0 for webOS; stable release and hardware validation remain pending.

## 0.19.0 – Release preparation

- Replace the prototype README and testing instructions with current installation, configuration, architecture and release validation documentation.
- Align GitHub IPK packaging with the local build: include the HTSP service, check all frontend ES5 sources and service syntax, verify version parity and inspect the resulting package.
- Document Timeshift storage findings, security constraints and supported deployment workflow.
- No runtime code removed or changed; no licence selected or public release created.

## 0.18.0 – Background resource optimization

- Render diagnostic logs and EPG performance statistics only when their UI is needed; retain bounded history.
- Stop metadata prefetch scans at the existing session budget and correctly release cancelled timer handles.
- Do not start new artwork or TMDB jobs while the app is hidden.
- Limit periodic EPG DOM updates to visible live overlays and refresh the channel menu on opening.
- Keep existing cache limits, playback transport and timeshift engine unchanged.

## 0.17.0 – Remote navigation and UI polish

- Back closes the interactive live OSD before opening the channel menu on a subsequent press.
- Explicit OK handling and correct first/last item navigation when a channel category is empty.
- Keep focused recording and playback controls visible inside scrolling containers.
- Guard empty recording/action lists and missing selected buttons.
- Refine playback section headings and focus styling in both themes.
- No changes to playback transport or timeshift engine.

## 0.16.1 – Recovery edge cases

- Detect stopped HTSP player media clock even while incoming data continues.
- Recheck pause/seek state before acting on asynchronous health responses.
- Recover confirmed lost timeshift sessions via existing reconnect policy and explain that buffered playback was lost.
- Preserve valid timeshift sessions on ordinary control failures.

## 0.16.0 – Timeshift subtitle synchronization

- Use player media time for subtitle expiration and clear frames.
- Reset subtitle timeline on timeshift player reload; reject stale asynchronous replies.
- Coalesce overdue display sets to the latest due frame.
- Streaming transport unchanged; hardware validation pending.

## 0.15.21 – Optional diagnostic tools

- Add a persistent, default-off diagnostics switch in Advanced settings.
- Hide diagnostics tab and advanced playback diagnostics when disabled; retain normal stream information and controls.
- Exclude hidden diagnostics tab from remote navigation.
- No changes to streaming or timeshift processing.

## 0.15.20 – Timeshift resume transport

- Coalesce MPEG-TS writes after confirmed pause/resume, up to 12 ms or approximately 32 KiB.
- Report video arrival and DTS gaps separately and count HTTP write batches.
- Initial live playback and prewarm paths unchanged.

## 0.15.19 – Local transport backpressure

- Queue HTTP output locally while the player is blocked; pause HTSP only at 512 KiB and resume below 128 KiB.
- Bound local pending output at 2 MiB; preserve packet order and invalidate stale drain callbacks on reconnect.
- Expose local queue peak, HTTP drain duration and socket pause count/duration separately from the requested TVHeadend queue size.
- Keep subtitle decoding, clocks, and Timeshift server queue settings unchanged for controlled comparison.

## 0.15.18 – Timeshift transport diagnostics

- Request a 2 MB HTSP server queue for Timeshift subscriptions only (previously default 500 KB).
- Expose TVHeadend queueStatus frame drops, queue peak, local backpressure and remux timestamp diagnostics in stream information.
- Leave video timestamp generation and DVB scheduling unchanged pending real-device measurements.

## 0.15.17 – Seamless DVB subtitle visibility

- Prepare one preferred DVB track (German or first available as fallback) even when subtitles are hidden.
- Toggle canvas visibility without restarting the HTSP stream or Timeshift buffer; preserve decoder and playback clock.
- Other subtitle tracks may still require a retune. Hidden decoding continues; performance requires TV validation.
- Timeshift video artifacts remain a separate investigation.

## 0.15.16 – DVB renderer resource optimization

- Stop snapshot requests when the service confirms subtitles are disabled or Timeshift is paused.
- Back off idle snapshot requests to 300 ms; keep presentation clock at 150 ms.
- Reuse the region canvas, cap queued bitmap data at approximately 8 MiB and expose queue/poll diagnostics.
- Preserve the existing PTS scheduling algorithm.

## 0.15.15 – DVB Timeshift pause/resume

- Preserve subtitle session, queue and playback clock on pause.
- Freeze subtitle expiration while paused and resume relative timers on playback.
- Identify native stream reconnects with a remux epoch and discard stale subtitle state.
- Add pause/resume/reset counters. Seek synchronization remains experimental and requires TV testing.

## 0.15.14 – Experimental player-clock subtitle scheduling

- Express subtitle timestamps relative to first video PTS.
- Queue subtitle display sets until the HTML video playback clock reaches their presentation time.
- Add media clock, target and queue diagnostics. Native clock origin on webOS requires validation; Timeshift is not yet validated.

## 0.15.13 – DVB subtitle display duration

- Carry normalized 90 kHz subtitle PTS into bitmap snapshots.
- Delay empty display-set clearing using the PTS interval relative to the preceding displayed bitmap, with bounded fallback duration.
- Add PTS interval and remaining clear delay diagnostics. This is relative timing, not yet native-player clock synchronization.

## 0.15.12 – DVB captured bitmap test

- Retain the last non-transparent DVB bitmap in the client per playback session.
- Replay the actual bitmap for ten seconds without live updates; show region coordinates and dimensions in diagnostics.
- Prevent in-flight responses from interrupting the preview.

## 0.15.11 – DVB display-set queue

- Retain a bounded sequence of subtitle display-sets instead of only the latest snapshot.
- Poll at 150 ms and count visible/empty frames, peak pixels and oversized regions.
- Experimental live preview; PTS synchronization remains open.

## 0.15.10 – DVB overlay diagnostics

- Fix renderer gating for source-element playback and bind requests to active HTSP session.
- Add canvas test and transport/pixel diagnostics to playback options.
- Replace unsupported CSS inset shorthand with explicit positioning for older webOS.

## 0.15.9 – DVB canvas overlay (experimental)

- HTSP exposes bounded decoded DVB region snapshots.
- Canvas draws subtitle regions independently of the native video player.
- Renderer clears expired overlays. Precise PTS and Timeshift synchronization remain future work.

# Changelog

## 0.15.8

- Experimental DVB indexed bitmap decoder with page, region, CLUT, object and 2/4/8-bit RLE parsing. Diagnostic only: display-set, nonzero pixel, missing object and error counters. No Canvas, RGBA output or timing integration yet. Synthetic tests only.

## 0.15.7

- Add selected DVB subtitle packet counters, segment framing validation, segment/page IDs, PTS and forwarded counts in playback options. Refresh diagnostics without retuning. No subtitle renderer or playback behavior changes.

## 0.15.6

- Fix strict ES5 syntax in DVB subtitle menu: replace block-level function declaration with function expression for webOS 3 compatibility.

## 0.15.5

- Show actual selected HTSP audio language, format and known channel count in OSD; clear on retune, use native audio metadata for HTTP when exposed.
- Experimental DVB subtitle passthrough: enumerate DVBSUB streams with page IDs, select one stream, signal DVB subtitle descriptor and packetize timed private PES. Preferred German/English or off; manual selection retunes and resets timeshift. Native bitmap rendering on webOS 3 unverified. No teletext subtitles or custom bitmap renderer.

## 0.15.4

- Switch HTSP audio tracks with a single OK, including timeshift (retune resets buffer).
- Persist preferred audio format (automatic, AC3, MPEG/AAC). Manual selection takes precedence, then preferred language, then format; compatible fallback if unavailable. Prewarm inherits format and checks compatibility. Device validation pending.

## 0.15.3

- Replace browser confirm for HTSP audio selection with remote-compatible two-step OK confirmation when timeshift is active. Clear pending selection on navigation or closing. Show feedback for already selected tracks. No codec changes; LG validation pending.

## 0.15.2

- Add DVB AC3 (Dolby Digital) to HTSP audio selection. Emit private data stream type 0x06, AC3 descriptor 0x6a and private_stream_1 PES ID 0xbd. Preserve legacy MPEG/AAC automatic and preferred-language choices when available; AC3-only channels use AC3. No transcoding. E-AC3 and DVB subtitles remain unsupported; real LG decoder compatibility unverified.

## 0.15.1

- OSD Programme opens current channel detail directly; Back returns to live TV. Regular EPG entry points retain overview navigation.
- Discover remote focus scrolls its own container using measured card and viewport coordinates rather than mismatched offset parents. Repeat alignment after focus layout; mouse wheel unchanged.
- Harmonize shared action dialogs and settings choices with dark/light surfaces, accent edges and focus styles. Device validation required.

## 0.15.0

- Reorganize settings into everyday playback and dedicated advanced settings. Preserve existing control IDs, stored preferences and remote navigation. Add bilingual section headings, grouped controls and sidebar icons for both themes. No playback engine changes.

## 0.14.9

- Enumerate compatible HTSP MPEG audio/AAC tracks in playback options and select a track by retuning. Warn before discarding active timeshift buffer. Save preferred audio language for future tunes, preserve default first-track behavior and check prewarm preference compatibility.
- Native HTTP/recording audio and subtitle selection retained. HTSP DVB subtitles and AC3 are not implemented; device validation required.

## 0.14.8

- Center Loading word independently of animated dots; compensate brand letter spacing.
- Optimistically update pause/resume label and icon while waiting for server speed acknowledgement; revert on failure. Replace aria-busy on pause button with internal data-pending state, keep opacity and visibility stable, renew OSD timer during command. Native pause behavior unchanged.

## 0.14.7

- Show branded cold-start splash with existing app icon and animated Loading dots until native playing; hide on settings, recovery, cancellation and suspend. No artificial startup delay.
- Keep pause button DOM and SVG icon stable across status updates; preserve label while request pending, avoid rebuilding visible OSD on activation, postpone OSD timeout during timeshift command, ignore concurrent status refresh while busy. Pause native player only if not already paused. Existing resume recovery retained. On-demand timeshift still requires initial retune.

## 0.14.6

- Select a buffered position while paused, with deferred server seek when resuming; the frozen video frame is intentionally unchanged until resume. Explicit Live TV resumes at live edge. Preserve timeshift subscription and reopen local remux after confirmed seek.
- Accelerate repeated timeline direction input from 30 seconds to 2 minutes and 5 minutes, clamp paused preview to buffer bounds, accept bounded integer relative seek requests. Suppress expected boundary messages. Requires LG/TVHeadend validation.

## 0.14.5

- Preserve HTSP subscription error codes/text and distinguish confirmed no-free-tuner errors from network outages. Retry tuner contention at 15–30 second intervals without switching to HTTP; keep recording priority and never stop recordings automatically.
- Read service error before releasing native playback session. Display tuner-specific errors in existing recording cards when server supplies matching error text. No predictive recording conflict detection.

## 0.14.4

- Start HTSP sync before initial live tune and wait up to ten seconds for selected channel mapping, then fall back to HTTP if unavailable. Request mapping immediately when sync starts. Apply same startup sequence after app resume so timeshift can work on first channel.
- Cancel pending startup on user tune, disconnect or suspend. Release background timers and requests on suspend; restart DVR sync and metadata prefetch on resume. Native screensaver policy unchanged; visibility events from actual device need validation.

## 0.14.3

- Active live health monitor every three seconds after playback starts; detect consecutive failed HTSP service status checks, lack of HTSP output bytes, or stalled HTTP media clock independently of native error events. Pause/seek/tuning and hidden app excluded.
- Route native HTSP failures through visible recovery backoff instead of immediate silent retune. Move recovery notice above OSD. Preserve user HTSP preference.

## 0.14.2

- Recover from HTTP playlist failures, native startup timeouts and stalled playback with bounded exponential retry delays (2, 4, 8, 16, 30 seconds; thereafter 30 seconds) while live playback is requested and auto-reconnect enabled. Preserve channel selection and HTSP preference.
- Show unobtrusive recovery status, clear on playback or cancellation, reset retry count after 30 seconds of stable playback. Do not retry paused timeshift or recordings. Startup timeout 20 seconds for HTTP; existing HTSP startup fallback retained.
- Recovery after server restart needs real device testing; initial connection failure before channels load is not covered.

## 0.14.1

- Preserve the user's HTSP preference when native playback or service startup fails. Temporarily fall back to HTTP for the current channel with a 60-second retry cooldown; retry HTSP on next channel, explicit reconnect or next tune after cooldown, without interrupting working HTTP playback.
- Show temporary fallback in diagnostics and log reason. No automatic changes to persisted playback preferences.

## 0.14.0

- Rework channel EPG detail into large programme hero, artwork with existing channel fallback, compact horizontal 24-hour schedule, live progress and prominent watch/record/series/alternative/options controls.
- Remote left/right selects programmes or actions; up/down switches focus rows. Reuse existing recording confirmation, metadata and alternative-airing flows. No playback engine changes.

## 0.13.9

- Add off, on-demand and always-active timeshift settings with migration from previous checkbox. On-demand runs ordinary HTSP until first pause, then retunes same channel with timeshift and queues pause. Explicit Live TV action releases on-demand buffer by retuning without timeshift; switching channels also releases it. Existing always-active users retain their preference.
- On-demand retune introduces a short interruption; no historical buffer exists before activation. Requires device validation.

## 0.13.8

- Replace unsupported Live TV glyph with inline SVG skip-to-live icon; preserve icon across OSD refreshes and theme changes. No change to timeshift buffering policy.

## 0.13.7

- Merge programme progress and timeshift buffer into one common time-axis bar. Teal elapsed programme, amber available buffer, playback marker and live edge. Extend axis to include buffered previous programmes if necessary; keep compact status text and existing seek controls.
- Remove separate timeshift bar. No functional changes to HTSP service.

## 0.13.6

- Separate real server-backed timeshift range from EPG programme progress, with buffer duration, playback marker, live edge, pause/delay state and explicit unknown state while waiting for status. Poll only while OSD visible.
- Up focuses timeshift track, down focuses controls, left/right skips ±30 seconds, OK on track or Live TV button requests subscriptionLive; no channel restart intended. Existing restriction on seeking while paused retained.
- Keep native LG screensaver and existing normal live mode.

## 0.13.5

- Remove custom black screensaver; native LG screensaver confirmed by device test.
- Make passive OSD action buttons clickable, invoke pause directly from focused OK and retry initial timeshift readiness within bounded deadline.
- Auto-dismiss timeshift notices after 3.5 seconds and on OSD close/new command.
- Omit absolute field for relative skips, constrain known buffer boundaries and use subscriptionLive at live edge. Preserve actual server rejection code and skip reply for diagnostics.

## 0.13.4

- Queue initial pause during tuning instead of silently ignoring it. Add experimental signed relative HTSP seeks (±30 seconds) from timeline while playing, server-confirmed skip and remux reconnect on the existing subscription, and status-based live delay display.
- Allow native pause screensaver policy; add black OLED protection after three minutes of pause if app stays visible. First key wakes the overlay without resuming.
- Seeking while paused and native screensaver lifecycle require further testing.

## 0.13.3

- Remove successful pause notification; OSD button indicates pause state.
- Suppress native player error/ended fallback during an intentional timeshift pause or speed transition, cancel pending reconnect, send sparse MPEG-TS null packets during pause, and preserve the HTSP subscription if the loopback player disconnects while paused. Reattach to the same loopback URL on resume if needed.
- Actual webOS pause/resume behavior still requires device testing.

## 0.13.2

- Unify automatic and interactive live OSD visuals; OK or video click activates controls instead of opening the channel list.
- Back opens channel list from live OSD; reserve up/down for timeline/action focus and only dedicated channel keys switch channels. Guide unchanged.
- Timeline focus is preparatory only; seeking is not implemented.

## 0.13.1

- Remote-first interactive live OSD: OK opens programme controls, left/right focus actions, OK activates, Back closes the interactive OSD or opens the channel list from live TV; Guide retains direct EPG access.
- Pause/resume, recording, programme guide and playback options accessible without dedicated media buttons; passive tune OSD remains non-interactive and does not steal focus. Interactive OSD auto-closes after 15 seconds of inactivity.
- Timeshift protocol and live playback remain unchanged.

## 0.13.0

- Opt-in experimental server-side HTSP timeshift pause/resume, with explicit subscription negotiation, asynchronous speed confirmation and pause-aware stream watchdog. No signed seeks or live-edge jumps yet.
- Disable prewarm promotion/pacing for timeshift subscriptions; normal live mode remains default. Add media keys and playback menu controls.

## 0.12.2

- Clear the recording hero unconditionally on empty lists and category reloads; prevent stale hero reuse when the selected index is -1.
- Resume the selected live channel when leaving the recording library after recording playback; retain the completed library as the intermediate return screen. Do not restart live when selecting another recording.
- Keep live playback and Luna implementation unchanged.

## 0.12.1

- Bypass browser caching for DVR reads; hide confirmed stopped/cancelled/deleted entries from stale server results for 60 seconds and update local list after mutation.
- Open active recordings by default when known, rename scheduled tab, and replace EPG recording underline with red record dot before title.
- Preserve live playback and Luna implementation.

## 0.12.0

- Separate scheduled and active DVR tabs using TVHeadend schedule state, with filtered pagination.
- Refresh upcoming/active tabs every 15 seconds while tab focus is idle, without interrupting card or dialog navigation.
- Reconcile recording badges with successful server snapshots, including empty snapshots; exact channel/title/time fallback for entries without an EPG event ID.
- Preserve existing timer, padding, library, recording playback and live playback implementations.

## 0.11.9

- Restore the tested 0.11.5 playback and Luna service implementation; remove experimental stream capture and export changes from 0.11.6–0.11.8. Pause further playback performance experiments.

## 0.11.5

- Optional experimental MPEG-TS decoder clock lead (700 ms vs baseline 100 ms; initial timestamp offset 2 s vs 1 s). Preserve packet ordering and A/V relative timestamps. Reject promotion across clock modes.
- Log codec and PCR/DTS statistics; enable native startup waiting/playing measurements for HTTP as well as HTSP. No change to HTTP streaming, initial channel mapping or pacing defaults.

## 0.11.4

- Replace media-clock stall inference with native waiting/playing event measurement, split by actual warm/cold promotion; report media clock progress separately.
- Optional experimental warm-buffer pacing (off by default), approximately 2.5 times estimated buffered data rate, bounded FIFO with backpressure and automatic return to live output. Keep existing cold path and startup mapping behavior.

## 0.11.3

- Retain up to two GOPs in the existing 4 MiB prewarm budget, preserve continuous mux timestamps and continuity counters, repeat tables/PCR at keyframes. Prefer the previous GOP when the newest is younger than 350 ms, subject to the 2.5-second age limit.
- Log promoted buffer size and age; estimate stable startup from one second of media-clock progress and report startup stalls. No artificial pacing added until measurements justify it.

## 0.11.2

- Experimental HTSP prewarm subscription (weight 10), bounded 4 MiB latest-keyframe MPEG-TS buffer, 20-second lease and promotion to weight 125 on matching channel selection.
- Reuse adaptive prediction and report actual promoted switches separately. Fall back to cold HTSP if the buffer is absent or stale.

## 0.11.1

- Reuse an authenticated HTSP playback socket across channel switches; allocate unique subscription IDs and send unsubscribe on stream release. Keep a 30-second bounded idle lease, close on explicit stop/suspend or connection change.
- Log new/reused playback session and subscription ID. Keep the existing remuxer and HTTP fallback unchanged. Prewarming remains a later milestone.

## 0.11.0

- Experimental HTSP live playback via a loopback-only tokenized HTTP MPEG-TS remuxer. Supports a single H.264/MPEG-2 video and MP2/ADTS AAC audio pair; direct HTTP remains default and fallback.
- Uses existing HTSP channel mapping. Disables HTTP prewarm while HTSP mode is selected. Timeshift and multiple tracks are not yet implemented.

## 0.10.12

- Require ES5 parsing of all frontend JavaScript and inline scripts before packaging; retain Node syntax checks for the service. Install the pinned build-only Acorn parser on first use.

## 0.10.11

- Fix legacy webOS JavaScript parsing by moving the Discover channel preference helper out of a conditional block.

## 0.10.10

- Consolidate simultaneous identical programmes across distinct channels in Discover before pagination for HTSP and HTTP results; require matching start/end and existing programme identity checks.
- Prefer scheduled/recorded entries, favorites and HD; show channel count and retain existing alternative-airing selection. Channel list and guide remain unchanged.

## 0.10.9

- Separate optional rapid-zap coalescing from implicit player loading; coalescing defaults off and only delays subsequent commands while tuning or while a zap is pending.
- Show active modes, average pre-player time and last ten measured completed channel switches; reset measurements on mode changes.

## 0.10.8

- Optional experimental player fast mode (off by default): omit explicit redundant load for automatic MIME live pass streams, retain full stop/reset and explicit play, and coalesce rapid channel key presses for 120 ms.
- Include final key debounce in switch timing; reset statistics on mode change. Add localized timing labels and measured time savings.

## 0.10.7

- Give channel logos a separate bounded RAM cache, hydrate existing persistent logos in the background after playback starts, and bypass the artwork queue on cached OSD/list logo hits even during tuning.
- Keep uncached downloads on the existing throttled artwork queue.

## 0.10.6

- Detect repeated A/B channel switching from completed live playback and predict the alternate channel; otherwise retain adjacent-channel prediction in the last zap direction.
- Keep history session-local and bounded; preserve one low-priority prewarm and existing lease limits. Expose prediction mode in diagnostics and logs.

## 0.10.5

- Split diagnostics into Overview, Performance, HTSP and Logs with warm/cold summary, comparison bars and session statistics reset.

## 0.10.4

- Add session-local warm/cold channel switch timing at the first native playing event, including median, average and player time (last 100 completed samples per class).
- Add prewarm request, readiness, observed expiry and hit counters plus aborted/failed switch counters to existing diagnostics. Initial playback, recording playback and reconnects are excluded from switch timing.
- Keep stream selection, priorities and prewarm lease unchanged.

## 0.10.3

- Avoid duplicate prewarm subscriptions during an active lease when the native player emits repeated playing events.
- Keep existing prewarm lease limits, low priority and HTTP playback unchanged.

## 0.10.2

- Optional experimental fast channel switching, off by default. Prepare one adjacent channel in the last switching direction via a low-weight HTTP pass stream in the service, discard incoming bytes and release after 20 seconds or on navigation/lifecycle changes.
- Hold the prepared stream until native playback begins when switching to its target. Existing HTTP playback remains unchanged. Verify server weight and device behavior before relying on tuner priority.

## 0.10.1

- Request seven days of HTSP EPG, bounded to 18,000 events; fall back on overflow or missing coverage.
- Transfer only channels with changed revisions, in one-channel batches to limit Luna payload size.
- Use local Discover cache for covered Now, Tonight, All, Favorites and Highlights views; retain HTTP for genre filters, search and incomplete coverage.
- Add Discover RAM and batch counters. Playback unchanged; device validation pending.

## 0.10.0

- Transfer HTSP EPG into a bounded per-channel app RAM cache in small four-channel batches, refresh on metadata revisions, and avoid transfers during tuning.
- Prefer fresh RAM data for now/next and covered programme guide windows, with HTTP fallback for missing coverage.
- Reduce repetitive EPG warming and expose RAM hit counters. Discover, seven-day horizon and video prewarming remain unchanged pending device validation.

## 0.9.9

- Display actual HTSP/HTTP current-next EPG read counters, average read times, mapping coverage and fallback reasons in Diagnostics.
- Display HTTP ticket, native player and total tune timings. No playback or data-source behavior change.

## 0.9.8

- Automatically start experimental HTSP synchronization after HTTP startup; retry on failure, stop on suspension and resume on foreground.
- Read per-channel current/next EPG from HTSP when channel mapping and event coverage are valid, otherwise use existing HTTP EPG reads.
- Preserve HTTP channel UUID inventory, full guide, Discover, DVR and playback. Manual diagnostic stop disables automatic sync for the current app session.
- Device validation pending.

## 0.9.7

- Do not interpret asynchronous HTSP metadata error fields (e.g. DVR entry errors) as RPC failures.
- Report failed RPC stage, sequence and server error text in sync diagnostics. HTTP playback unchanged.

## 0.9.6

- Align programme artwork to the top in Discover, recording library and programme details while keeping horizontal centering and legacy Chromium fallback.
- Keep channel logo and cast portrait positioning unchanged. No playback or HTSP logic changes.

## 0.9.5

- Extract production years from EPG subtitles and film headers (including multiple countries).
- Require an exact year match when a year is known; invalidate previous automatic match cache keys while retaining manual mappings.
- Include EPG subtitles in movie detection. HTTP playback and HTSP service logic unchanged.

## 0.9.4

- Route HTSP sync operations through the working private Luna probe endpoint instead of registering additional methods.
- Validate response operation to detect legacy service responses.
- HTTP playback unchanged.

## 0.9.3

- Synchronize service package version with application release and report running service version in the existing HTSP probe.
- Add build-time check for matching service/app version and required sync commands in the manifest.
- If webOS retains an old service process, restart the TV before retesting. No HTTP playback changes.

## 0.9.2

- Experimental persistent HTSP metadata synchronization with a 24-hour initial EPG request, bounded caches, add/update/delete processing and diagnostic counters.
- Manual start/stop in Diagnostics; stop on app suspension. Existing HTTP playback and UI data remain unchanged.
- Physical device and service lifetime validation pending.

## 0.9.1

- Add explicit top-level service ID to services.json matching LG service template and package name.
- Disable minification for legacy webOS compatibility and inspect built IPK for HTSP service before installation.
- Keep probe private to the application. Device registration still needs verification.

## 0.9.0

- Experimental integrated HTSP diagnostic service packaged in the same IPK. TCP hello, challenge authentication, getSysTime permission check and server capability reporting.
- Existing HTTP playback remains unchanged. No additional server, no HTSP media playback yet.
- Node 0.12-compatible built-in modules; physical device and Luna service packaging validation pending.

## 0.8.12

- Persistent 30-day cache for TVHeadend channel logos and logo artwork fallbacks, with separate 250-entry/8 MB budget and server/account keys. External logos without authenticated binary download continue to use browser loading.
- Restore the active live channel on app foreground return using standard and WebKit visibility events, webOSRelaunch, focus and pageshow; deduplicate lifecycle events and avoid restarting intentionally stopped playback.
- Prefer native YouTube deep link, falling back to TV browser on launch rejection. Internal playback not implemented. Device validation pending.

## 0.8.11

- Restore optional TMDB trailer selection and webOS browser launch on the verified 0.8.10 startup baseline.
- Retain ES5 storage fix and startup diagnostics; resume live channel only after a real visibility transition.
- Browser launch and playback still need device validation.

## 0.8.10

- Fix ES5 strict-mode syntax error: replace block-level function declaration inside DVR storage polling loop with a function expression. Retain boot diagnostics. Physical device verification pending.

## 0.8.9

- Preserve the original boot error instead of overwriting it with the watchdog timeout. Report script loading failures and initialization checkpoints, including saved settings and playback startup.
- Catch synchronous initialization exceptions. No data migration. Physical device diagnostic pending.

## 0.8.8

- Revert the experimental 0.8.7 trailer integration to the 0.8.6 code baseline after a reported black screen on startup.
- Add independent early startup error display to help diagnose initialization failures.
- No settings migration or deletion; physical TV startup still requires verification.

## 0.8.7

- Discover and EPG details offer a YouTube trailer when TMDB supplies a valid trailer key. Prefer selected language and official trailers.
- Launch standard YouTube watch URL through webOS browser, avoiding unsupported embedded playback; restore the selected live channel when returning if the app remains running.
- Cache trailer metadata with details. Browser launch, playback and return behavior require physical webOS testing.

## 0.8.6

- Virtual series folders across completed recordings, optional season folders when explicit season information exists, episode sorting and Back navigation. No server files or recording rules modified.
- Read actual recorder filesystem free/total capacity from TVHeadend comet/poll; hide when unavailable.
- Recognize documented native DVR image_backdrop, image_poster, image_still and fanart_image fields.
- Load recording metadata in batches; render only 12 cards at a time. Device validation pending.

## 0.8.5

- Refresh EPG timeline with channel logos, programme times, recording markers and consistent theme.
- OK on a selected programme opens a large shared programme detail view with artwork, EPG description, TMDB rating, genres, cast portraits and recording actions.
- CH +/- scrolls programme details; Back returns to the selected guide cell. Existing channel schedule remains available through channel labels. Device validation pending.

## 0.8.4

- Consistent Arctic-inspired light palette across Discover, recording library, EPG, settings, live TV and recording dialogs.
- Light hero and card gradients, teal focus indicators, readable text and consistent borders; preserve full-bleed artwork and channel-logo containment.
- Compact Discover tabs to accommodate Highlights. No playback or data changes. Physical display validation pending.

## 0.8.3

- Discover opens on Highlights: ranked film, series, sport and documentary suggestions from the next 24 hours, with prime-time, HD, favorites and channel diversity weighting.
- Deduplicate repeated titles, exclude short and nearly finished programmes, cache rankings for three minutes. Keep Tonight and Now as separate categories.
- No extra external metadata requests required. Device validation pending.

## 0.8.2

- Refined live TV sidebar with current/next mini-EPG, airtimes, larger channel logos, compact navigation and CSS category arrows.
- Full-width minimal OSD with channel identity, clock, remaining time, current recording status and next programme. Remove misleading static recording action chips.
- Preserve fullscreen playback, existing remote key mapping and auto-hide; light/dark styling. Physical device validation pending.

## 0.8.1

- Flat settings redesign matching Discover and recording library, with consistent focus, fields and light/dark styling.
- Custom remote-controlled selection dialogs for language, theme, MIME and TMDB language; retain underlying select values and existing change handlers.
- Up/down navigation, confirm/cancel, keyboard field focus and localized remote hints. Physical webOS validation pending.

## 0.8.0

- Cinematic recording library with focused hero, artwork cards, channel logos, recording status and resume progress.
- Visible scheduled, currently recording, completed and series-rule categories, remote navigation and paginated library.
- Existing recording management and playback actions retained. Progress uses actual saved playback position and available duration; device validation pending.

## 0.7.3

- Expand native TVHeadend artwork fields and nested image references; fall back to TMDB when native image decoding fails.
- Opportunistic background TMDB metadata prefetch from already cached EPG events for the next 36 hours, up to 120 titles per connection; foreground requests prioritized and background work suspended during tuning, menus, hidden app and recording playback.
- Existing persistent metadata cache reused; image files still loaded when needed. Device validation pending.

## 0.7.2

- Discover series detection recognizes DVB soap/drama subtype and explicit series/episode hints in EPG text, not just optional series-link fields.
- TMDB search retries punctuation variants of full titles and supports unclassified EPG events. Retain conservative exact normalized matching and use year to resolve ambiguity.
- Invalidate previous automatic match cache keys; preserve manual assignments. Add unmatched-title diagnostics.
- Device and real EPG validation pending.

## 0.7.1

- Discover logo badges prefer EPG imagecache URLs and use Live TV logo candidates as fallback.
- Prioritize logo requests, skip detached jobs and release image queue slots on decode timeout.
- Hide undecoded badge images and browser alternative text. Device validation pending.

## 0.7.0

- Cinematic Discover redesign: focused-event hero, four-column artwork shelf, channel logos, compact information and recording status.
- Full-bleed programme images, contained channel-logo fallback, legacy CSS and remote navigation.
- Existing EPG categories, date navigation, search and recording actions retained. Device validation pending.

## 0.6.6

- TMDB film and series details in programme and recording actions: year, rating, runtime, genres, cast and localized overview.
- Reuse manual match identity and retain automatic match identity in a versioned cache. Cache compact details for 30 days.
- Preserve original EPG descriptions and recording controls. Device validation pending.

## 0.6.5

- Manual TMDB artwork matching in programme actions and recording details with editable search, title/year/type selection and reset.
- Overrides persist locally per server and event/recording identity, independent of automatic cache clearing. Native programme images retain priority.
- Remote control navigation; physical device validation pending.

## 0.6.4

- Persistent IndexedDB cache for TMDB matches and eligible JPEG artwork, bounded to 250 entries and approximately 12 million encoded characters.
- Positive results expire after 30 days, misses after one day; clear-cache control and graceful fallback when persistent storage is unavailable.
- Match production year from explicit EPG data or conservative title/description patterns; separate cache keys by year and language.
- Ambiguous titles remain unmatched; device and CDN CORS validation pending.

## 0.6.3

- Larger focusable settings checkboxes with visible checked state.
- TMDB connection test and conservative title variants, including series subtitle fallback.
- Display channel artwork immediately, upgrade to TMDB imagery asynchronously when matched.
- Device and external API validation pending.

## 0.6.2

- Optional TMDB artwork preview: user-supplied v3 key, language selection, conservative exact-title matching for movie/series EPG events, bounded lookup queue and session cache.
- Native programme artwork preferred; TMDB when absent, then channel logo and typography.
- Local plaintext API key disclosure and TMDB credit text; official brand asset and release compliance pending.
- Legacy webOS TLS/CORS and real API key validation pending.

## 0.6.1

- Fall back to the actual channel logo when native programme artwork is absent or fails to load.
- Artwork in recording list and recording actions, with channel matching by UUID or unambiguous name.
- Prune detached image jobs and time out external image loads.
- No third-party metadata provider or credentials. Device validation pending.

## 0.6.0

- Native TVHeadend programme artwork in Discover and programme actions, typographic fallback.
- Rework channel image loading: multiple URL candidates, authenticated arraybuffer retrieval, image signature detection and data URLs.
- Shared bounded in-memory image cache, two concurrent requests; no third-party metadata provider.
- Actual artwork availability and legacy webOS decoding require device validation.

## 0.5.8

- Per-server/account recording padding defaults (5 min pre, 10 min post), settings page, per-event advanced overrides and manual timer padding.
- EPG recording creation followed by UUID-specific padding update; partial failure explicitly reported.
- Edit padding for scheduled recordings and series rules; existing timers are not bulk modified.
- Explicit zero uses negative sentinel according to current TVHeadend implementation; compatibility and effective padding require server testing.

## 0.5.7

- Manual one-off DVR timers with native text inputs, channel and explicit start/end dates, including overnight recordings.
- Enable, disable or delete existing series rules with confirmation. Deleting a rule also removes pending timers per TVHeadend semantics.
- API and device runtime testing pending.

## 0.5.6

- Local per-server/account recording resume, continue or restart, position persistence and live recording HUD progress.
- Periodic upcoming DVR status lookup and indicators in Discover, mini EPG and EPG details when event identifiers are available; existing EPG DVR markers retained.
- Hardware and API field validation pending; manual timers and series rule management remain open.

## 0.5.5

- Completed recording playback using validated same-origin DVR ticket playlist URLs.
- Recording pause/resume and 30-second seek where supported by native player.
- Confirmed cancellation, graceful stop and completed-file deletion through DVR API.
- Series rules remain read-only. Device/server tests pending.

## 0.5.4

- Discover favorites category based on locally saved channel favorites.
- Alternative airings lookup using matching episode identifiers or matching title and substantial description with episode consistency.
- Correct literal title search escaping.
- Hardware and API validation pending.

## 0.5.3

- Replace custom Discover keyboard with native HTML text input for webOS system keyboard integration.
- Preserve search, remote focus navigation and German/English labels.
- Native keyboard behavior on hardware pending verification.

## 0.5.2

- Discover title search with remote-friendly on-screen keyboard.
- Seven-day evening browsing with green/yellow day shortcuts.
- Programme actions show description and date before recording.
- Hardware and server validation pending.

## 0.5.1

- Discover preview: server-wide EPG browsing, tonight, now, movies, series metadata, sports, documentaries and all programmes.
- Three-column paginated text cards, German/English, light/dark and remote navigation.
- Reuse DVR event action menu; no external artwork or metadata provider.
- Bounded sequential EPG paging; server/TV validation pending. Recording playback and management remain open.

## 0.5.0

- DVR foundation: confirm and submit EPG event recordings, live programme recording, and CRID series requests via TVHeadend.
- Read-only scheduled/completed/series recording lists with remote navigation.
- Prevent repeated local submissions for known events; no automatic retry of DVR writes.
- Recording playback, cancellation, deletion, manual timers and complete status synchronization remain pending. Hardware/API validation pending.

## 0.4.3

- Remote playback options via Info/right when OSD is visible.
- Native audio/text track selection where exposed by the HTML media player; explicit unavailable state otherwise.
- Stream resolution/profile and track counts.
- Optional bounded reconnect on stream error/end or prolonged buffering; stop/background cancels retries.
- Device verification pending; no claim of native track support on legacy webOS.

## 0.4.2

- Import TVHeadend channel tags as additional categories where channel-grid membership is available.
- Direct numeric channel selection with timeout or OK, Back cancels.
- Blue key returns to previous channel.
- Hardware testing pending; logo issue remains open.

## 0.4.1

- Replace the favorites button with a left/right channel category carousel.
- Keep red as the dedicated favorite toggle and preserve focus across category changes, including empty favorites.
- Category-specific channel count and translated navigation hints.

## 0.4.0

- Mini EPG with current programme and progress in the channel list.
- Server-specific local favorites, red/left shortcut, and favorites filter.
- Use EPG channelIcon as fallback when channel-grid icon is unavailable.
- German and English labels; hardware verification pending.

## 0.3.9

- Slim theme-aware scrollbars for legacy Chromium/webOS; no playback or navigation changes.
- Device verification pending.

## 0.3.8

- Fix EPG timeline rendering regression: rename the local tick counter that shadowed the translation function.
- Preserve German/English localization and playback.

## 0.3.7

- English and German localisation with automatic system language detection (webOS locale service with browser fallback), manual selection and English fallback.
- Localised settings, channel menus, programme guide, OSD and recording previews; preserve TVHeadend metadata and English diagnostic logs.
- No stream restart for manual language changes. Hardware validation pending.

## 0.3.6

- Cache now/next data in memory and warm adjacent channels after playback begins; request missing EPG as soon as the player opens.
- Remote-selectable programme detail rows and a hierarchical recording action menu (preview only).
- Hardware validation pending.

## 0.3.5

- Clean EPG detail layout with theme-specific high contrast surfaces and flat recording action previews.
- Set documented webOS iconColor to match icon background; launcher verification pending.
- Preserve Back handling and native playback.

## 0.3.4

- Use app-managed Back key handling via webOS manifest; dismiss programme OSD before opening channels.
- Selecting the currently playing or tuning channel closes the menu without restarting the stream.
- Subtle on-air accent and recording action previews for all programme details.
- Preserve logo diagnostics separately from playback events and add image decoding fallback.
- Device verification pending.

## 0.3.3

- Flat Dark and Light themes with persistent selection.
- Large TV-readable settings tabs and separate diagnostics.
- Mint programme titles and non-functional recording action previews.
- Set launcher background colour; device support pending.
- Native playback unchanged.

## 0.3.2

- Translucent guide with larger type and 24-hour channel detail.
- Idle dismissal of channel menu (12s) and guide (60s); hierarchical Back navigation.
- Channel logo field and HTTP diagnostics, initial fallback tiles.
- Skip empty player resets and update Veylo app icon.
- Hardware validation pending.

## 0.3.1

- Multi-channel three-hour EPG timeline, seven channels per page, time navigation and per-channel details.
- Defer channel menu rendering and logo loading until opened; defer EPG until playback; log first-picture startup time.
- Hardware validation pending.

## 0.3.0

- Fullscreen-first TV experience, restore last successfully played channel per server, fallback to first channel.
- Semi-transparent left channel menu and OSD; remove preview screen and playback buttons.
- Separate programme guide with channel selection and upcoming events.
- Hardware validation pending.

## 0.2.2

- Larger fullscreen OSD typography for couch viewing.
- Normalize imagecache URLs to configured server, authenticated image loading with FileReader and diagnostics.
- Remove redundant player reset, delay EPG requests and pause new logo requests during tuning; log ticket and playback timings.
- Hardware testing pending.

## 0.2.1

- Reverse channel-up/down direction.
- Fetch relative TVHeadend imagecache logos with authenticated requests.
- Current and next EPG events, programme progress and fullscreen OSD. Hardware validation pending.

## 0.2.0

- TV-first interface with scalable typography, channel rows and optional logos, separate settings and diagnostics, clock and live playback panel.
- Remote navigation and channel switching in fullscreen; temporary channel overlay.
- Retain native playback and authenticated playlist ticket mechanism. Device validation pending.

## 0.1.2

- Add focused fullscreen exit control and remote OK/Back handling.
- Optional locally stored login after successful connection, with automatic reconnect and password removal when unchecked. Credentials are not encrypted at rest.

## 0.1.1

- Use authenticated TVHeadend playlist tickets for native playback.

## 0.1.0

Initial experimental TVHeadend native playback lab for webOS 3+. Hardware validation pending.
