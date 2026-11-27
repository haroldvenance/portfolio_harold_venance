# Portfolio — MBOUMBA-DZUCHEU Harold

Next.js 14 · TypeScript · Framer Motion. Site : https://mboumba-harold.zalatech.net

## Lancer en local
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Où modifier quoi
- `lib/i18n.ts` : tous les textes FR/EN, coordonnées (`profile`), URL du site et de Zalatech.
- `app/layout.tsx` : métadonnées SEO (title, Open Graph, Twitter, icônes, canonical).
- `app/page.tsx` : données structurées JSON-LD (Person, Organization Zalatech, WebSite).
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` : robots.txt, sitemap.xml, manifest.
- `app/globals.css` : design (variables de couleur clair/sombre en haut du fichier).
- `public/zala.png` (logo mode clair) · `public/sombre.png` (logo mode sombre).
- `public/favicon.ico`, `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` : le « H ».
- `public/og-image.jpg` : image d'aperçu des partages (1200×628).

## Après la mise en ligne
1. Ajouter le site dans Google Search Console et soumettre `/sitemap.xml`.
2. Tester l'aperçu de partage (LinkedIn Post Inspector, WhatsApp).
