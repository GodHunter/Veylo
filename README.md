# Veylo

Local-first live TV for webOS, powered by TVHeadend.

Veylo is a remote-first television client built without a frontend framework. It targets the legacy Chromium 38 engine on LG webOS 3, with a bundled HTSP service and native video playback.

## Features

- Live TV with HTTP playback and optional HTSP MPEG-TS remuxing
- Fast channel switching and adjacent-channel prewarming
- Channel logos, categories, favourites and last-channel startup
- Programme guide, channel programme details and mini EPG
- Discover, programme search and optional TMDB artwork
- Recording library, recording playback, instant and scheduled recordings, series rules
- Audio track selection, language and audio-format preferences
- DVB bitmap subtitles on the HTSP path
- Server-side Timeshift with pause, resume, seeking and return to live TV
- Light and dark themes, German and English interface
- Automatic reconnection and optional diagnostic tools

- Guided first setup with connection checks, local recovery and factory reset
- Shared remote-friendly selection dialogs, explicit text editing and manual recording date/time picker
- In-app updates from GitHub Releases with SHA-256 and package identity verification

Availability depends on TVHeadend configuration, account permissions, stream codecs and the native player. Veylo 1.0.0 is prepared for its first stable release; see [release notes](docs/release-1.0.0.md) and [GitHub Releases](https://github.com/GodHunter/Veylo/releases) for availability. Compatibility beyond the tested webOS 3 setup is not established.

## webOS compatibility

**Hardware tested:** webOS TV 3.x on the maintainer's LG television, including extended everyday use. Newer versions (4.x–26) are development targets but remain unverified; webOS 1.x–2.x are outside the current target.

See the [webOS compatibility matrix](docs/compatibility.md) for platform versions and emulator/simulator coverage. Using a different LG TV? Please [submit a compatibility report](https://github.com/GodHunter/Veylo/issues/new?template=compatibility.yml), including partial or unsuccessful tests.

## Quick start

1. Enable Developer Mode on the TV and configure a device in the webOS CLI or webOS Dev Manager.
2. Download the matching IPK and SHA-256 file from [GitHub Releases](https://github.com/GodHunter/Veylo/releases), when available, or build locally. Verify the checksum before installing.
3. Open Veylo and follow the first setup wizard. Enter the TVHeadend host, HTTP/HTSP ports and dedicated account credentials, then run the connection checks.
4. Start with profile `pass` and automatic MIME detection. The wizard enables HTSP playback if its connection check succeeds; HTTP remains available as fallback.
5. For Timeshift, enable it in TVHeadend and choose a Timeshift mode in Veylo. See the [setup guide](docs/setup.md).

### Build on Windows

Install Node.js, npm and the webOS CLI:

```powershell
npm install -g @webos-tools/cli
git clone https://github.com/GodHunter/Veylo.git
cd Veylo
.\build.ps1
.\build.ps1 -Install -Device LG-TV
```

The device name must match your configured CLI device. Packages are generated under `dist/`. Both the application and HTSP service must be included.

### Build on GitHub

Run **Actions → Build IPK → Run workflow** and download the Veylo-IPK artifact after a successful build. Repository access is required where applicable.

## Remote control

OK opens the live programme overlay; Back or LIST opens the channel list. In the channel list, Left/Right changes categories and Up from the first channel reaches the EPG, Discover, recordings and settings navigation bar. GUIDE opens the EPG. Red toggles favourites while a channel row is focused; Yellow opens settings. Text fields enter editing mode only with OK or a pointer click. Conventional media buttons are supported when delivered by webOS; availability varies by remote and TV model.

## Updates

Open Settings → Software update. A release must include the matching IPK and SHA-256 assets. Developer Mode must remain active. After verification, Veylo displays a countdown and installs the package; reopen the app from the TV Home menu afterwards. Automatic relaunch is not required or guaranteed. Only numeric stable release versions are supported by the current updater.

## Documentation

- [Installation and TVHeadend configuration](docs/setup.md)
- [Release validation and troubleshooting checklist](docs/testing.md)
- [Architecture and development](docs/architecture.md)
- [Localization](docs/localization.md)
- [Changelog](CHANGELOG.md)
- [Technical audit](docs/release-audit.md)
- [Release procedure](docs/releasing.md)

## Support Veylo

Veylo is free to use. If you enjoy the app and would like to support continued development, you can make a voluntary contribution via the GitHub Sponsor button or [PayPal](https://www.paypal.com/donate/?business=godhunter%40posteo.de&no_recurring=0&currency_code=EUR&item_name=Veylo). Thank you for your support!

## Privacy and security

Use a dedicated TVHeadend account with only the permissions you need. HTTP and HTSP are intended for a trusted network; do not expose them directly to the internet. Remembered credentials and optional TMDB settings are stored locally without encryption. TMDB metadata retrieval is optional and contacts an external service.

Veylo is independent of LG, TVHeadend and TMDB.

## License

Veylo's original project code is licensed under the [GNU General Public License, version 3 only (GPL-3.0-only)](LICENSE). Copyright © 2026 Veylo contributors. Third-party components retain their own terms; see [third-party notices](docs/third-party.md). Corresponding source and build scripts for distributed releases are available from the matching Git tag. Veylo is provided without warranty.
