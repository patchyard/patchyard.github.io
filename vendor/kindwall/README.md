# Kindwall widget (vendored)

These files are copied unchanged from [patchyard/kindwall](https://github.com/patchyard/kindwall)
so the demo wall on `/kindwall/` is drawn by the same renderer that ships in Kindwall's
`embed.js`. Kindwall is licensed under the Apache License 2.0.

- Commit: [`ac05b72`](https://github.com/patchyard/kindwall/commit/ac05b7263e0f2ceaa385e3616eb6de1d04723056)
- Date: 2026-12-02

| Here                  | In Kindwall                        |
| --------------------- | ---------------------------------- |
| `widget/render.ts`    | `packages/widget/src/render.ts`    |
| `widget/styles.ts`    | `packages/widget/src/styles.ts`    |
| `shared/constants.ts` | `packages/shared/src/constants.ts` |
| `shared/types.ts`     | `packages/shared/src/types.ts`     |

`shared/index.ts` is written by the script and stands in for `@kindwall/shared`.

Don't edit these files here. To update them, run this from the repository root:

```bash
pnpm kindwall:widget ../kindwall
```
