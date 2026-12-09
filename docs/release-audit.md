# Technical release audit – 0.99.26

Scope: repository inventory and targeted static review of application startup, recovery, artwork, service access, HTSP connection lifecycle, update validation and packaging. This is not a penetration test or a device certification.

## Findings and disposition

| Area | Finding / disposition |
| --- | --- |
| Artwork | External artwork already bypasses the authenticated XHR path. Hardened origin validation and rejection of ambiguous URL characters; no credential disclosure was demonstrated. Redirect behavior on legacy WebKit still requires device validation. |
| Reset | Prevent new artwork/metadata queue work during reset and prevent deferred resume while reset is active. Preserve suspended playback state so cancellation after a failed reset can resume. |
| Connection | Remembered anonymous connections can auto-connect; reject invalid HTTP and HTSP ports. |
| Updater | HTTPS with explicit CA roots, restricted hosts, SHA-256, package identity/version and delayed commit are retained. Reject malformed release assets and fractional archive sizes; clean up failed temporary writes. |
| Local service | Private Luna command; local remux server bound to 127.0.0.1 with a per-session token. |
| Data | Local credentials and optional TMDB key are unencrypted. Use a dedicated least-privilege TVHeadend account; HTTP/HTSP only on a trusted network. |
| Build | ES5 validation for first-party app/service files and regression tests retained; two additional test cases. |

## Outstanding before 1.0

- Run the local package build and all regression tests, then test on actual LG webOS 3.
- Verify update from 0.99.26 to a later package, including countdown, manual reopen, and HTSP playback.
- Run a prolonged live-TV / switching / timeshift soak test; observe CPU, memory, tuner subscriptions and background/foreground transitions. Static review cannot establish leak freedom.
- Exercise failure paths: unavailable TVHeadend, invalid credentials, no free tuner, interrupted download, failed reset and optional features denied.
- Review updater decompression limits, temporary package cleanup after abrupt process termination, and independent release signing. SHA-256 from the same release is an integrity check, not independent publisher authentication.
- Re-run secret scanning across working tree and history; review dependencies and build provenance. No new secret scan or dependency vulnerability scan was executed in this audit.
- Resolve licence selection, documentation, installation prerequisites and supported-device claims before public 1.0 release. Other webOS versions remain unverified.
- Review remaining experimental playback toggles, keyboard/remote navigation and translations during UI audit.

No server-side deletion or recording mutation was added. No automatic app relaunch was reintroduced.
