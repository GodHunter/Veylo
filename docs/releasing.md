# Release procedure

## Candidate

Use a numeric 0.99.x package for the final candidate. The existing updater rejects suffixes such as `-rc.1` and GitHub pre-releases. For a private candidate test, install the package locally using the CLI; for an end-to-end updater test a numeric release must be published as a regular latest release with both assets. Do not publish a candidate as latest without deliberately accepting that existing users may receive it.

## Local Windows build

```powershell
git pull
git status --short
gitleaks git . --redact --log-opts="--all"
gitleaks dir . --redact
.\build.ps1
```

The build checks ES5, service syntax, regression tests, exports the TLS root bundle, generates the icon, builds the IPK and writes its SHA-256 file. Inspect output and ensure a clean source revision. Review build dependencies and select a licence before the public stable release.

## Publish 1.0.0

The maintainer accepted extended webOS 3.x hardware use on 2026-12-09. Keep unverified platforms explicitly unverified; additional PC compatibility checks are not a blocking requirement for 1.0.0. Review unresolved failures, choose a licence, then bump app/service/UI versions together to 1.0.0, update CHANGELOG and build from the matching commit. Require a successful Build IPK run on the exact release commit. Create tag `v1.0.0` and prepare a draft GitHub release. Download the matching CI artifact and attach `com.veylo.tv_1.0.0_all.ipk` and `com.veylo.tv_1.0.0_all.ipk.sha256` before publishing. Verify the tag points to the built revision and both assets match their checksum before making the release public. The release-published workflow currently also attempts an upload; when assets are already attached, skip that upload after verifying the existing assets instead of overwriting them. Verify download and update from the tested prior version after publication. SHA-256 confirms integrity, not an independent publisher signature.

## Screenshots and support

Use actual TV captures with credentials, private addresses and personal information removed. Obtain permission for any third-party content shown, or use synthetic demo programme data for distributable screenshots. Do not imply support for untested TV models. Report reproducible problems with version, TV model/webOS, TVHeadend version and redacted diagnostics.
