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

After the final device checklist passes, bump app/service/UI versions together to 1.0.0, update CHANGELOG and build from the matching commit. Create tag `v1.0.0` and a regular GitHub release. Attach `com.veylo.tv_1.0.0_all.ipk` and `com.veylo.tv_1.0.0_all.ipk.sha256` before publishing. Verify both assets are downloadable, the tag points to the built revision, and update from the tested prior version. SHA-256 confirms integrity, not an independent publisher signature.

## Screenshots and support

Use actual TV captures with credentials, private addresses and personal information removed. Obtain permission for any third-party content shown, or use synthetic demo programme data for distributable screenshots. Do not imply support for untested TV models. Report reproducible problems with version, TV model/webOS, TVHeadend version and redacted diagnostics.
