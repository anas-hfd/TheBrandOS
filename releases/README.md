# Release artifacts

`manifest.json` describes the public Alpha release. Binary artifacts are **not**
committed to git; this folder is mounted or copied into the deployment at
release time.

## Publish an artifact

1. Build and verify the Windows Alpha locally.
2. Register each file with the helper (it copies the file, computes SHA-256 and
   byte size, and writes the manifest):

```powershell
npm run release:add -- windows-installer "C:\builds\BrandOS_0.1.0-alpha_x64-setup.exe"
npm run release:add -- windows-portable "C:\builds\BrandOS_0.1.0-alpha-portable.zip"
npm run release:add -- sample-project "C:\builds\BrandOS_Sample.brandos"
```

3. Optionally set the release date and signing state in `manifest.json`
   (`releasedAt` as ISO 8601, `signed: true` when Authenticode-signed).
4. Deploy `releases/` with the manifest and files. `/download` and
   `/api/releases/latest` detect files automatically; no code change is needed.

Artifact ids are fixed in the manifest and validated by `src/lib/release.ts`.
Download URLs are allowlisted: `/api/download/<artifact-id>` only ever serves the
file mapped to that id inside this directory.
