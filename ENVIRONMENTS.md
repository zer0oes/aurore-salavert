# Environnements local et production

Le front-end Angular et l'API / administration Strapi sont regroupés dans un dépôt
et un déploiement Heroku. En production, les deux domaines pointent vers la même
application Heroku : le site reste sur `www.aurore-salavert.fr` et l'API ainsi que
l'administration restent sur `strapi.aurore-salavert.fr`.

| | Local | Production |
|---|---|---|
| Front-end | `http://127.0.0.1:4200` | `https://www.aurore-salavert.fr` |
| API / admin Strapi | `http://127.0.0.1:1338` | `https://strapi.aurore-salavert.fr` |
| Base de données | `aurore-salavert_back-end/.tmp/data-local.db` (SQLite) | PostgreSQL via `DATABASE_URL` |
| Images et vidéos | `aurore-salavert_back-end/public/uploads` | S3 |
| Runtime Node.js | 22.x | 22.x |

## Installation et développement local

Depuis la racine du dépôt, installer toutes les dépendances des deux espaces de
travail avec une seule commande :

```powershell
npm.cmd ci
```

Dans deux terminaux ouverts à la racine :

```powershell
npm.cmd run start:local --workspace=backend
```

```powershell
npm.cmd run start:local --workspace=aurore-salavert-front-end
```

Le back-end local force `NODE_ENV=development`, SQLite et le provider de médias
local. Les identifiants PostgreSQL et S3 éventuellement présents dans `.env` ne
sont jamais utilisés pour écrire pendant ce lancement.

La synchronisation suivante est l'unique passerelle de copie des contenus de
production vers SQLite :

```powershell
npm.cmd run sync:production-content --workspace=backend
```

Elle n'écrit jamais en production.

## Heroku

Déployer le dépôt racine avec le buildpack Node.js. `npm run build` compile le
front-end, le place dans les fichiers statiques de Strapi, puis construit
l'administration Strapi. Le `Procfile` racine démarre ensuite Strapi, qui sert
à la fois le site et l'API.

Conserver les variables de configuration de production existantes
(PostgreSQL, clés Strapi, S3 et SMTP) et définir `MY_HEROKU_URL` sur
`https://strapi.aurore-salavert.fr`. Ajouter les deux domaines personnalisés à
la même application Heroku et conserver leurs certificats TLS. Ne pas supprimer
l'ancienne application avant d'avoir vérifié le site, l'API et l'administration
sur les deux domaines.
