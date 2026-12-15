# Release artifacts

`manifest.json` describes the public Pre-Alpha Prototype release. Binary artifacts are **not**
committed to Git; they are either placed locally in this folder for Node deployments, uploaded to
Cloudflare R2 (`RELEASES_BUCKET`), or hosted on GitHub Releases (`BRANDOS_RELEASES_BASE_URL`).

## Publishing a build

1. Build and verify the Windows Pre-Alpha Prototype locally.
2. Register each artifact with `npm run release:add` (it copies the file here,
   computes its byte size and SHA-256 hash, and updates `manifest.json`):

```powershell
npm run release:add -- windows-installer "C:\builds\BrandOS_0.1.0-pre-alpha_x64-setup.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
npm run release:add -- windows-portable "C:\builds\BrandOS_0.1.0-pre-alpha_x64-portable.exe" --url "https://github.com/anas-hfd/TheBrandOS/releases/tag/v0.1.0-pre-alpha" --no-copy
npm run release:add -- sample-project "C:\builds\BrandOS_Sample.brandos"
```

3. For Cloudflare Workers, either upload the files to the `brandos-releases` R2 bucket or attach
   them to a GitHub Release and set `BRANDOS_RELEASES_BASE_URL` plus the artifact `sizeBytes` and
   `sha256` fields in `manifest.json`.
4. Confirm `/download` and `/api/releases/latest` show the updated version, byte size, and SHA-256.
