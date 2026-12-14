# Portfolio

Filip Sieniawski's portfolio. His 22 public projects sit on the 22 stars of Sagittarius, at their real distances. In English (`/`) and Polish (`/pl/`).

Next.js (static export), React Three Fiber, plain CSS.

```
npm install
npm run dev      # http://localhost:3000
npm test         # sky and camera math, project-to-star mapping
npm run build    # static site in out/, served from /Portfolio
```

- Text and projects, both languages: `app/content.ts`
- Camera: angles `VIEWS`, close-up distance `CLOSE`, pull-back between projects `BACK_OFF` in `app/sky.ts`
- Star data: `node scripts/fetch-stars.mjs` (HYG Database, CC BY-SA 4.0)
