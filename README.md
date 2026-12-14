# 13 Dimensions Studio Website

The Next.js App Router project lives at the workspace root. It follows the approved single-page section order and uses the approved website copy, with the supplied demo assets where they match the portfolio content.

## Project layout

```text
src/
  app/                 App Router page, layout, and global styles
  components/
    layout/            Persistent header, navigation drawer, and footer
    sections/          Home, showreel, services, portfolio, about, contact
    ui/                Shared presentation components
  data/                Navigation and reusable content data
  lib/                 Reserved for shared helpers
public/
  images/              Portfolio previews and client marks
  media/               Background and final showreel videos, plus poster
```

## Start locally

Use Node.js 20.9 or newer, then run `npm.cmd install` and `npm.cmd run dev` from PowerShell. In other shells, use `npm install` and `npm run dev`.

## Asset and integration notes

- The supplied `Showreel/` folder contains separate background and final MP4 files. The background video plays muted and loops in the Home hero; the final video has playback controls in the Showreel section. Source videos remain in that folder, with website copies in `public/media/`.
- The supplied demo folder contained a showreel still, three vehicle visualization images, and six client marks. Contact overlays and recording artifacts were cropped from the display copies; the originals remain in `demo-assets/`.
- The client area repeats the six demo marks across two staggered, zigzag marquee rows moving right to left at offset speeds. Final client selection and profile destinations can replace the demo entries later.
- No matching images for the other listed projects were supplied. Their project details are present; image areas without matching files use restrained CSS artwork.
- Client marks are presented under “Selected Clients & Project Experience,” with attribution language from the approved copy and no claim that each organization was a direct Studio client.
- The inquiry form is not connected to a delivery service yet. It shows the approved error guidance and public email instead of reporting a false success.
- Social labels are included without links until approved profile destinations are supplied.
