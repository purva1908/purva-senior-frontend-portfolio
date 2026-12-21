# Purva Tayde — Senior Frontend Developer Portfolio

A responsive, dark-theme portfolio built with React, TypeScript and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Add your professional headshot as `public/profile.jpg`.
2. Add your latest resume as `public/Purva_Tayde_Resume.pdf`.
3. Update `src/data.ts` with your verified email, LinkedIn, GitHub, exact job titles, employment dates and project details.
4. Review every project bullet for accuracy and remove any confidential client or product information.
5. Add only working public repository/demo links.
6. Update the page title and description in `index.html` if your preferred positioning changes.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. Deploy, then add your custom domain if you have one.

## Project structure

```text
purva-senior-frontend-portfolio/
├── public/
│   └── README-ASSETS.txt
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
└── README.md
```
