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

Availability depends on TVHeadend configuration, account permissions, stream codecs and the native player. This is a pre-1.0 project; compatibility beyond the tested webOS 3 setup is not established.

## Quick start

1. Enable Developer Mode on the TV and configure a device in the webOS CLI or webOS Dev Manager.
2. Install a package produced by the GitHub **Build IPK** workflow, or build locally.
3. Open Veylo and enter your TVHeadend HTTP origin (for example `http://192.168.1.10:9981`) and dedicated account credentials.
4. Start with profile `pass` and automatic MIME detection. Enable HTSP playback under Advanced settings if desired.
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

## Documentation

- [Installation and TVHeadend configuration](docs/setup.md)
- [Release validation and troubleshooting checklist](docs/testing.md)
- [Architecture and development](docs/architecture.md)
- [Localization](docs/localization.md)
- [Changelog](CHANGELOG.md)

## Support Veylo

Veylo is free to use. If you enjoy the app and would like to support continued development, you can make a voluntary contribution via the GitHub Sponsor button or [PayPal](https://www.paypal.com/donate/?business=godhunter%40posteo.de&no_recurring=0&currency_code=EUR&item_name=Veylo). Thank you for your support!

## Privacy and security

Use a dedicated TVHeadend account with only the permissions you need. HTTP and HTSP are intended for a trusted network; do not expose them directly to the internet. Remembered credentials and optional TMDB settings are stored locally without encryption. TMDB metadata retrieval is optional and contacts an external service.

Veylo is independent of LG, TVHeadend and TMDB. No open-source licence has yet been selected; repository access or publication alone does not grant redistribution rights.
