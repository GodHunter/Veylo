# Third-party components and services

Veylo's original code is GPL-3.0-only. This does not relicense third-party material.

| Component | Role | Terms / source |
| --- | --- | --- |
| Acorn 8.15.0 | Build-only ES5 parser | MIT; https://github.com/acornjs/acorn |
| Node.js | Build runtime and TV platform runtime | https://github.com/nodejs/node/blob/main/LICENSE |
| webOS CLI | External build and installation tool | https://github.com/webos-tools/cli |
| webos-service | LG platform-provided service API | https://github.com/webosose/nodejs-module-webos-service ; not declared as a bundled npm dependency |
| Mozilla root CA certificates | Generated from build-time Node.js bundled roots by tools/export-update-ca.js | https://www.mozilla.org/en-US/about/governance/policies/security-group/certs/ ; review source and applicable notices for the distributed bundle |
| TVHeadend | Separate server communicating over HTTP/HTSP | https://github.com/tvheadend/tvheadend |
| TMDB | Optional external metadata and artwork | https://www.themoviedb.org/terms-of-use ; returned content is not licensed by Veylo |

The inspected frontend loads local scripts without a third-party framework; the inspected service imports local modules, Node built-ins and the platform webos-service API. This is a targeted source review, not a complete provenance or binary dependency audit. Before publishing, inspect the actual IPK, retain applicable third-party notices, verify artwork/icon provenance and provide the matching complete source and build scripts. External services and platform software retain their own terms.
