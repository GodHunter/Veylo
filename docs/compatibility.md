# webOS compatibility

Veylo targets LG webOS TV 3.x and newer as a development goal, not a guarantee of compatibility. The original development television has passed extended everyday use, including live TV, HTSP, Timeshift, DVB subtitles and recordings. This is a maintainer-reported hardware result, not certification of every model or firmware revision.

| webOS TV | Model years | Chromium | Hardware validation | PC test |
| --- | --- | --- | --- | --- |
| 1.x–2.x | 2014–2015 | WebKit (app engine) | Outside current target | Not planned |
| 3.x | 2016–2017 | 38 | Confirmed on maintainer's TV (0.99.x; exact model/firmware not recorded here) | Not run |
| 4.x | 2018–2019 | 53 | Unverified | Emulator available; not run |
| 5.x | 2020 | 68 | Unverified | Emulator available; not run |
| 6.x | 2021 | 79 | Unverified | Emulator available; not run |
| 22 | 2022 | 87 | Unverified | Simulator available; not run |
| 23 | 2023 | 94 | Unverified | Simulator available; not run |
| 24 | 2024 | 108 | Unverified | Simulator available; not run |
| 25 | 2025 | 120 | Unverified | Simulator available; not run |
| 26 | 2026 | 132 | Unverified | Simulator available; not run |

Platform release years and engines follow [LG's official platform specifications](https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine); upgraded TVs may have different model years.

## Testing without additional televisions

Use [webOS Studio and SDK tools](https://webostv.developer.lge.com/develop/tools/sdk-introduction). LG provides VirtualBox-based [emulators](https://webostv.developer.lge.com/develop/tools/emulator-introduction) through webOS 6.x and [simulators](https://webostv.developer.lge.com/develop/tools/simulator-introduction) for webOS 22 onward. Start with 4.x, 6.x, 22 and 26, then cover the intervening versions.

Check startup, navigation, setup, HTTP API access, localization and service startup where supported. Use a dedicated test TVHeadend account on a trusted network. Simulator limitations include unsupported mediaOption and some platform APIs; neither emulator nor simulator results establish native TV playback, hardware decoding, DVB timing, Timeshift or installer compatibility on physical hardware.

### Automated launch checks on Windows

Install the official LG tools and the desired simulators first. Set up the SDK location according to LG's CLI guide. For an emulator, boot its VirtualBox VM and configure the CLI target using `ares-setup-device`; use a dedicated emulator target, not a physical TV.

```powershell
.\tools\test-webos.ps1 -DryRun
.\tools\test-webos.ps1 -Mode Simulator -Versions 22,26
.\build.ps1
.\tools\test-webos.ps1 -Mode Emulator -Device emulator -WebOSVersion 6.0
```

The simulator command launches the source directory; the emulator command installs the built IPK. JSON reports are written under dist. A successful CLI exit is recorded as launch-requested, not a verified runtime result. The SDK must be installed locally; the script does not install or boot VirtualBox VMs, close simulators, control UI interactions, or verify JS service availability. Review the inspector and test the app interactively after launch. Do not run multiple emulator VMs on the same configured port simultaneously.

Record PC results separately from hardware results. A single positive report confirms only the reported model, firmware, app version and tested features.

## Community testing

Have a different LG TV? Please submit a [compatibility report](https://github.com/GodHunter/Veylo/issues/new?template=compatibility.yml). Partial reports and failed tests are welcome. Never include credentials, stream tickets, API keys or private network addresses.

See [release validation](testing.md) for the full checklist.
