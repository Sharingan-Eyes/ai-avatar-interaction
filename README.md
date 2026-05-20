# 3D Avatar Gallery

A Next.js app that renders a 3D VRM avatar viewer with simple previous/next navigation and drag-and-drop loading.

## What it does

- Displays a full-screen VRM viewer canvas.
- Loads avatar models from files in `public/`.
- Lets you switch avatars with left/right controls.
- Supports dragging a local `.vrm` file onto the canvas to preview it.

## Tech stack

- Next.js 14
- React 18
- TypeScript
- Three.js + `@pixiv/three-vrm`
- Tailwind CSS

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000).

## Avatar files

The app currently cycles through these files:

- `public/AvatarSample_A.vrm`
- `public/AvatarSample_B.vrm`
- `public/AvatarSample_C.vrm`
- `public/AvatarSample_D.vrm`

To change the default list, edit `VRM_FILES` in `app/page.tsx`.

## Available scripts

- `npm run dev` - start local development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run Next.js lint checks
- `npm run lint:fix` - run lint and auto-fix issues
- `npm run format` - check Prettier formatting
- `npm run format:fix` - format all files with Prettier

## Notes

- `.env.example` exists from an earlier OpenAI integration, but the current viewer flow does not require environment variables.
