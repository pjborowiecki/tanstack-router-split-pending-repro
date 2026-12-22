# A code-split pendingComponent replaces the layout

```sh
npm install
npm run start
```

1. Open http://localhost:3000. The header and "Home" show.
2. Click "Posts". The preview server delays the chunk of `/posts` by 3 seconds.

**Expected:** the header and "Home" stay until the chunk arrives, then "Posts pending" shows below the header, then "Posts".

**Actual:** after `defaultPendingMs` only "Layout pending" shows. The header is gone until the chunk arrives.

`vite.config.ts` groups `pendingComponent` with `component`, as the automatic code splitting guide shows.
