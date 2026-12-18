# Aurore Salavert — Front-end

Application Angular 16 du site Aurore Salavert.

## Prérequis

- Node.js 22.x (version recommandée : 22.23.2) et npm
- le back-end local démarré sur <http://127.0.0.1:1338>

Depuis la racine du monorepo, installer une fois les dépendances des deux applications :

```bash
nvm install 22.23.2
npm ci
```

La commande `start:local` détecte ensuite automatiquement un Node 22 installé par nvm ou nvm-windows et lance Angular avec ce runtime. Il n'est pas nécessaire d'exécuter `nvm use` avant chaque démarrage.

Si Node 22 est installé dans un autre emplacement, indiquer son exécutable avec la variable `LOCAL_FRONTEND_NODE_BINARY`.

Exemple PowerShell :

```powershell
$env:LOCAL_FRONTEND_NODE_BINARY = 'C:\chemin\vers\node.exe'
npm run start:local
```

## Démarrer et développer localement

```bash
npm run start:local
```

Le serveur de développement est disponible sur <http://127.0.0.1:4200>. Il utilise la configuration Angular `development`, appelle l'API locale et recharge automatiquement la page après une modification du code source.

Pour travailler sur le back-end et le front-end en même temps, utiliser deux terminaux depuis la racine du dépôt :

Les deux applications partagent le runtime Node.js 22.x et leurs dépendances sont installées par le workspace racine.

```bash
# Terminal 1
cd aurore-salavert_back-end
npm run start:local
```

```bash
# Terminal 2
cd aurore-salavert_front-end
npm run start:local
```

## Construire localement

### Build de production

```bash
npm run build
```

Cette commande crée le build optimisé dans `dist/aurore-salavert_front-end`, génère le sitemap et inclut `robots.txt`. Depuis la racine, `npm run build` ajoute ensuite ces fichiers aux ressources publiques de Strapi et construit également l'administration.

### Build de développement en continu

```bash
npm run watch
```

Cette commande reconstruit l'application avec la configuration locale à chaque modification, sans démarrer de serveur web.

## Déploiement

En production, Strapi sert le site Angular et l'API depuis la même application
Heroku. Les domaines `www.aurore-salavert.fr` et `strapi.aurore-salavert.fr`
peuvent rester attachés à cette application.

Pour une vue d'ensemble des environnements, consulter [ENVIRONMENTS.md](../ENVIRONMENTS.md).
