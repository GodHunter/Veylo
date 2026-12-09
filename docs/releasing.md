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

The build checks ES5, service syntax, regression tests, exports the TLS root bundle, generates the icon, builds the IPK and writes its SHA-256 file. Inspect output and ensure a clean source revision. Review build dependencies, packaged GPLv3 license and applicable third-party notices before the public stable release. The local Windows build is the authoritative source of release assets; GitHub Actions provides independent build validation.

## Publish 1.0.0

The maintainer accepted extended webOS 3.x hardware use on 2026-12-09. Keep unverified platforms explicitly unverified; additional PC compatibility checks are not a blocking requirement for 1.0.0. Review unresolved failures and packaged third-party notices. The app, service and UI versions are now 1.0.0. Require a successful Build IPK run on the exact release commit, then build locally from that clean commit using build.ps1. Create tag `v1.0.0` and prepare a draft GitHub release. Attach the locally generated `com.veylo.tv_1.0.0_all.ipk` and `com.veylo.tv_1.0.0_all.ipk.sha256`. Verify the tag points to the built revision, inspect the package contents and check its checksum before publication. GitHub Actions does not publish or overwrite release assets. Verify download and update from the tested prior version after publication. SHA-256 confirms integrity, not an independent publisher signature.

## Screenshots and support

Use actual TV captures with credentials, private addresses and personal information removed. Obtain permission for any third-party content shown, or use synthetic demo programme data for distributable screenshots. Do not imply support for untested TV models. Report reproducible problems with version, TV model/webOS, TVHeadend version and redacted diagnostics.
