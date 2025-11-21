# Starter

Proyek ini adalah monorepo Turborepo. Ini termasuk aplikasi frontend (admin dan user) menggunakan Next.js dan app router, terdapat juga package shared untuk UI (MUI dan tailwind), state form handling (zod) dan juga menggunakan react query. Semua code menggunakan TypeScript untuk keamanan tipe data.

# Catatan

Sebenarnya dapat ditambah lagi beberapa hal

- [stroybox](https://storybook.js.org/) untuk ui documentasikan UI dan ini sangat berguna terutama mengetahui props
- [translate](https://www.i18next.com/overview/getting-started) ini multi laguage bisa pakai ini dan nanti seklian buat di google sheet config dan list transalte nya entah bahasa indonesia dan beberpa bahasa lainnya yang akan di config sekaligus melali google sheet, jadi auto update list transalate nya

## Cara install and running

Run the following command:

```sh
cd insurance-app
pnpm install #menggunakan pnpm ya agar lebih wush wush

#untuk running
pnpm dev:user (akan di port 3000)
pnpm dev:admin (akan di port 3001)

#untuk running sekaligus data menggunakan
pnpm run dev

#runningnya tidak bisa hubungi saya ahahahaha
```

## What's inside?

- `admin`: terdapat login page dan dashboard
- `user`: landing page profile / personal website
- `package/api`: serluruh api handling disini dan dapat digunakan secara global
- `@repo/ui`: berisikan reusable component agar dapat di akses secara global dan juga dapat menjamin design sistem

### Utilities

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Resourch

- [turborepo](https://turborepo.com/) monorepo Turborepo
- [mui](https://mui.com/) UI library
