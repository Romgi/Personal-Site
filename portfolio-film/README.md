# Jonathan Graydon — portfolio film

A 96-second portfolio reel edited at 1920 × 1080 and 30 fps. The original electronic score runs at 120 BPM. The concert chapter uses archival performance photographs.

Run these commands from `portfolio-film`.

```sh
npm ci
npm run dev
```

Open **Portfolio** in Remotion Studio. Its timeline contains named scenes and a separate music track. To export the H.264/AAC master to `out/Jonathan-Graydon-Portfolio.mp4`, run `npm run render`.

The composition uses the website’s existing `../public/images` library. The current home-page capture and soundtrack live in `src/media`. Fonts ship with the installed packages, so playback and rendering use local assets.
