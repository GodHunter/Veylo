# Veylo 1.0.0 – First stable release

Veylo is a local-first, remote-controlled TVHeadend client for LG webOS televisions. This first stable release brings together live television, programme discovery, recordings and time-shifted playback in a native webOS application.

## Highlights

- Live TV via HTTP or the bundled HTSP service, including adjacent-channel prewarming.
- Channel categories, favourites, logos, last-channel startup, on-screen programme information and EPG.
- Discover and programme search, optional TMDB artwork, alternative airings and detailed programme information.
- Instant, scheduled and series recordings, recording library and resume playback.
- Audio-language and format preferences, DVB bitmap subtitles, and server-side Timeshift with pause, seeking and return to live.
- Remote-friendly first setup, German and English, light and dark themes, local recovery and optional diagnostics.
- In-app updates from GitHub Releases with SHA-256 integrity and package identity checks.

## Compatibility

Extended everyday use on the maintainer's LG webOS TV 3.x television has been accepted. Later webOS generations are development targets, not verified hardware support. See [the compatibility matrix](docs/compatibility.md) and submit a compatibility report for your device.

## Installation

Enable LG Developer Mode, download the matching IPK and SHA-256 file from the release, verify the checksum and install with the webOS CLI or webOS Dev Manager. Complete the first-setup wizard using a dedicated TVHeadend account. See [setup](docs/setup.md).

## Known limitations

- Playback, recording and Timeshift depend on TVHeadend configuration, permissions, available tuners and native codec support.
- DVB subtitle timing may vary with broadcast timing and the native player. Prewarming is bypassed when persistent subtitles are enabled.
- Newer webOS hardware and emulator/simulator results remain unverified.
- Developer Mode must remain active. Reopen Veylo manually after an update.
- HTTP/HTSP and locally stored credentials are intended for a trusted network; the app's local credential storage is not encrypted.
- A release-provided SHA-256 checksum checks integrity, not independent publisher authenticity.

## License

Veylo's original code is GPL-3.0-only. See LICENSE and docs/third-party.md. Matching source and build scripts are available from the release tag. Veylo is independent of LG, TVHeadend and TMDB.

Thank you to everyone who tests Veylo and reports compatibility or problems.
