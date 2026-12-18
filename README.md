# Portfolio Aurore Salavert

Monorepo réunissant le site Angular (`aurore-salavert_front-end`) et l'API /
administration Strapi (`aurore-salavert_back-end`). Le workspace npm racine,
le `Procfile` et le build Heroku lancent les deux parties dans une seule
application.

## Installation et développement

Node.js 22.23.2 et npm 10 ou plus récent sont requis. Depuis la racine :

```powershell
npm.cmd ci
```

Lancer chaque partie dans un terminal séparé :

```powershell
npm.cmd run start:local --workspace=backend
```

```powershell
npm.cmd run start:local --workspace=aurore-salavert-front-end
```

Construire les deux applications ensemble :

```powershell
npm.cmd run build
```

## Heroku

Déployer la racine de ce dépôt avec le buildpack Node.js. Le build compile le
front-end et le copie dans les fichiers statiques de Strapi ; le dyno web
démarre ensuite Strapi et sert le site, l'API et l'administration.

Conserver les variables de configuration de production déjà utilisées par
Strapi (PostgreSQL, clés, S3 et SMTP) et définir `MY_HEROKU_URL` sur
`https://strapi.aurore-salavert.fr`. Attacher `www.aurore-salavert.fr` et
`strapi.aurore-salavert.fr` à la même application Heroku. Les détails des
environnements et la procédure de vérification figurent dans
[ENVIRONMENTS.md](./ENVIRONMENTS.md).
