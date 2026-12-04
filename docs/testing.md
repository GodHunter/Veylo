# Playback lab

Build: install Node.js 20+ and the LG CLI with npm install -g @webos-tools/cli. Run python3 tools/icon.py and ares-package src -o dist (create dist first). Install the IPK with webOS Dev Manager or ares-install -d LG-TV dist/com.veylo.tv_0.1.0_all.ipk.

Use the TVHeadend LAN origin (port 9981). Try a dedicated account with streaming and web interface permissions. The prototype uses Basic auth for API requests and attempts a TVHeadend stream ticket for media playback; TVHeadend version, authentication and CORS may affect these requests. A direct authorized HTTP stream URL is provided as a diagnostic fallback. Do not expose TVHeadend or relax network permissions globally. Passwords are not persisted; the server and username are stored locally. HTTP is unencrypted; use a trusted LAN.

1. Connect and verify channel count.
2. Select Das Erste HD; use profile pass and automatic MIME.
3. Play for 5 minutes, stop and check subscription release in TVHeadend.
4. Repeat with MPEG-TS MIME hint, ZDF HD and SD channels. Use the direct URL field for an existing HLS stream if available; this app does not generate HLS.
5. Capture the on-screen diagnostics, video error code, and server subscription state. The first milestone is native playback, not full EPG/DVR.

Remote: up/down moves between controls except on selects (native option navigation); right leaves a select; OK activates buttons; Back exits fullscreen or stops. Actual remote behavior, file-origin CORS and native stream playback require hardware verification.
