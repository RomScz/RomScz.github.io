# romain-sconza.com

Mon site personnel, en anglais (`/`, la version par défaut) et en français (`/fr/`). L'ancienne adresse `/en/` renvoie vers `/`.

React 19, TypeScript et Vite. Les pages sont prérendues en HTML statique, puis hydratées. Aucune autre dépendance à l'exécution.

## Développer

Node 22.12 ou plus récent (26 conseillé).

```sh
npm install
npm run dev        # serveur de développement
npm test           # tests
npm run lint
npm run typecheck
npm run build      # site complet dans dist/
npm run preview    # sert dist/ en local
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Textes, expériences, compétences | `src/content/fr.ts` et `src/content/en.ts` |
| E-mail, profils, fichiers du CV | `src/content/site.ts` et `public/cv/` |
| Couleurs, taille des bandes | `src/styles/global.css` |

Les deux langues partagent le même type (`src/content/types.ts`) : un champ oublié dans l'une d'elles bloque la vérification des types, et un test compare leur structure.

## Le ruban

`src/lib/ribbon.ts` calcule cinq tracés SVG parallèles à partir d'une ligne centrale. `Ribbon.tsx` les dessine en haut et en bas de la section Expérience. Entre les deux, la bande verticale est un simple dégradé CSS. Sa position et sa largeur viennent uniquement du CSS (`--stripe`), mesurées par `useRibbonFrame`.

## Déployer

Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui vérifie, construit et publie le site.

Dans **Settings > Pages**, la source doit être **GitHub Actions**.

### Nom de domaine

L'ordre compte : si le domaine est déclaré dans GitHub alors qu'il redirige encore vers `romscz.github.io`, les deux se renvoient l'un à l'autre en boucle.

1. Chez IONOS, supprimer la redirection de `romain-sconza.com`, puis créer ces enregistrements DNS, sans toucher aux MX (e-mails) :

   | Type | Nom | Valeur |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `romscz.github.io` |

2. Une fois le DNS propagé, saisir `romain-sconza.com` dans **Settings > Pages > Custom domain**, puis cocher **Enforce HTTPS**.
3. Relancer le workflow pour mettre à jour les URL canoniques et le sitemap.

## Polices

[Anybody](https://github.com/Etcetera-Type-Co/Anybody) et [Mona Sans](https://github.com/github/mona-sans), sous licence SIL OFL (voir `src/assets/fonts/`).
