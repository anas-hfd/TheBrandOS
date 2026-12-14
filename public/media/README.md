# Video slots

The home page auto-detects the two films at request time. Drop the finished MP4 files here and they activate immediately — no code change.

| Film | Expected file | Poster (already present) | Slot state when missing |
| --- | --- | --- | --- |
| 01 — Intro film (60 s) | `public/media/intro-film.mp4` | `public/media/poster-intro.svg` | "In final cut" modal with a link to `/demo` |
| 02 — Product demonstration (90 s) | `public/media/product-demo.mp4` | `public/media/poster-demo.svg` | "In final capture" modal with chapter list |

## Encoding

- Container: MP4 (H.264 video + AAC audio, `faststart` / web-optimized).
- Resolution: 1920×1080, 16:9, 30 fps (the demo timeline shows 30 fps).
- Audio: stereo AAC, normalize to roughly −16 LUFS for web.
- Keep each file web-sized (typically 30–90 MB); the files are served from `/media/` by the Next.js public folder.
- Burn in captions or add an `.srt`/`.vtt` track before publishing if dialogue is present.

## Notes

- `src/lib/media.ts` checks for the file's existence on the server. With `output: "standalone"`, make sure `public/` (including `public/media/`) is copied or mounted next to the running server.
- The product demo's chapter markers live in `src/app/page.tsx` (`productChapters`). Keep them in sync with the final edit.
- Do not invent product UI in the films. Only record workflows that are verified in the downloadable Windows Alpha. AI and voice features belong in the closing roadmap card, clearly labeled as roadmap.
- To replace a poster, export a 1600×900 SVG or PNG/JPG and update the `poster` prop on the matching `<VideoSlot>` in `src/app/page.tsx`.
