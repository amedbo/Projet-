# Projet

[![CodSpeed](https://img.shields.io/endpoint?url=https://codspeed.io/badge.json)](https://app.codspeed.io/amedbo/Projet-?utm_source=badge)

A React + TypeScript sales management app. The app sources are stored in
`projicte bis ahmed.zip`.

## Benchmarks

The benchmarks in `bench/` use [Vitest](https://vitest.dev) and
[CodSpeed](https://codspeed.io). Before each run, the app is unpacked from the
zip into `.bench-app/` (ignored by Git), so the benchmarks always measure the
current content of the zip.

They measure:

- `bench/render.bench.tsx`: server rendering of the `SalesManagement` page and
  of a 100-row sales table built with the `ui/table` and `ui/button` components.
- `bench/utils.bench.ts`: the `cn()` class name helper and `buttonVariants`.
- `bench/toast.bench.ts`: the toast store reducer from `ui/use-toast`.

Run them with:

```sh
npm ci
npm run bench
```

On every pull request and every push to `main`, the `CodSpeed` GitHub Actions
workflow runs the benchmarks and CodSpeed reports performance changes on the
pull request.
