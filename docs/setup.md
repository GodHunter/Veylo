# Installation and configuration

## Requirements

- LG webOS TV with Developer Mode and a working deployment connection. Development hardware: webOS 3 / Chromium 38.
- Reachable TVHeadend HTTP interface (default TCP 9981). For HTSP playback and synchronization, the configured HTSP port (default TCP 9982) must also be reachable.
- Dedicated TVHeadend account with web interface, streaming and HTSP permissions as applicable; DVR permissions only for recording features.
- Compatible native video/audio codecs. Use the pass profile as the initial baseline.
- For local Windows builds: Windows PowerShell, Node.js, npm.cmd and webOS CLI. For the Linux CI build: Node.js and Python 3.

No universal TVHeadend version or TV model support matrix has been verified.

## Deployment

Configure Developer Mode and the TV in your CLI device list. Use `ares-setup-device --list` to check the configured name. Build with `.\build.ps1` or install with `.\build.ps1 -Install -Device LG-TV`. Alternatively install the generated IPK using a compatible deployment manager. The IPK must contain both `com.veylo.tv` and `com.veylo.tv.htsp`.

Keep Developer Mode valid according to the TV's own settings. The app is not yet a store release.

## First connection

The first setup wizard asks for language, server protocol and hostname/IP, HTTP and HTSP ports, and account credentials. It checks channel access (required), EPG, recording access and HTSP (optional). It then offers audio/subtitle preferences, theme and optional TMDB key. Existing installations skip first setup. In regular settings enter the full HTTP origin including port, username and password. Remember login only on a trusted television: saved passwords are not encrypted. Prefer a reachable LAN address if local DNS resolution is unreliable. Do not disable authentication or expose the server globally to solve connection issues.

Start with automatic MIME detection and profile pass. HTSP playback is an advanced option; the HTTP engine remains a fallback. Enable diagnostic tools under Settings → Advanced only when needed.

## Timeshift

Enable Timeshift in TVHeadend and select Off, On demand or Always active in Veylo's playback settings. Changes apply on the next tune. On-demand mode can require a retune when starting Timeshift.

A RAM-only test resolved most observed Timeshift stutter on the development NAS. Suggested starting point for diagnosis, **not a universal production configuration**:

| TVHeadend setting | Test value |
|---|---|
| Enabled | Yes |
| Maximum period | 60 minutes |
| Maximum size | 10000 MB |
| Maximum RAM size | 512 MB |
| RAM only | Yes |
| On-demand | No |
| Fit to RAM | No |

Use RAM-only only if sufficient memory is available. The effective recording window is constrained by bitrate and the RAM limit, not just the configured period. For longer retention, test RAM plus a writable disk-backed Timeshift directory. A mixed RAM/disk configuration has not been validated as equivalent to RAM-only on the development NAS.

When running TVHeadend in a container, ensure the Timeshift path exists inside the container, has adequate free space and is writable by the service account. If stutter returns, compare RAM-only and disk-backed playback with identical channels and settings.

Timeshift buffers are session-specific; server restart, channel changes or app suspension can discard them. Recovery may return to live TV rather than restore the old buffer.

## Optional metadata

Enable TMDB in Metadata settings and provide your own API key. TVHeadend programme metadata and artwork remain the primary sources where available. TMDB matching is best-effort; manual artwork matching is supported. Requests to TMDB leave the local network.

## Recording and remote controls

Choose Record programme from programme actions, adjust pre/post padding and optionally enable series recording. Without a series link, Veylo creates a title-matching rule restricted to the selected channel. Confirm to submit. Series rules can be managed separately under Recordings; deleting a rule is not a request to delete completed recordings. Use the manual timer under scheduled recordings for a custom date and time. The remote date/time picker uses the TV's local time; verify the TV time zone.

## Local recovery

Settings → Advanced → Recovery offers cache clearing, preference reset, setup reconfiguration and factory reset. These are local operations, not deletion of TVHeadend recordings or configuration. Factory reset removes saved credentials and restarts first setup. Keep your credentials and optional TMDB key available.

## Accessibility: subtitles

Enable persistent subtitles in Playback settings or the playback overlay. This preference survives channel changes and app restarts. Choose a preferred language and whether alternatives are allowed. Language selection applies on the next tune; selecting a different DVB track in the overlay may require retuning. DVB subtitle support requires HTSP playback. Channels without suitable subtitles show none without disabling the global preference.
