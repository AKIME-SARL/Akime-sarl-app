# A-KIME Sarl — Plateforme Web Officielle

> Version **6.2.0** — GitHub Initial Release

## Périmètre de cette version

Cette version (V6.2) inclut :
- ✅ **Page d'accueil** (`public/index.html`) — design Figma complet
- ✅ **Panel d'administration** (`public/admin/`) — redesign complet, design system unifié
- ✅ **Backend API** (Node.js / Express / MongoDB) — 28 endpoints
- ✅ **Auth JWT dual-token** — Access + Refresh + vérification rôle

Non inclus dans ce push (à venir) :
- `public/welcome.html` — espace client
- `public/login.html` — page de connexion publique
- `public/signup.html` — inscription

## Stack

| Couche | Technologie |
|--------|-------------|
| Runtime | Node.js ≥ 22 |
| Framework | Express 4.x |
| Base de données | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Frontend | HTML5 / CSS3 / Vanilla JS |
| Font | Montserrat (Google Fonts) |

## Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-org/akime-website.git
cd akime-website

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.example .env
# Remplir MONGODB_URI, JWT_SECRET, JWT_REFRESH_SECRET, EMAIL_*

# 4. Promouvoir les admins en base
npm run fix-admin-roles

# 5. (Optionnel) Peupler les données de démonstration
npm run seed

# 6. Démarrer
npm start
```

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Démarrage production |
| `npm run dev` | Mode développement (nodemon) |
| `npm test` | Exécuter les tests unitaires Node.js |
| `npm run fix-admin-roles` | Promouvoir les emails ALLOWED_ADMIN_EMAILS en admin |
| `npm run seed` | Peupler la base avec des données de démo |
| `npm run backup` | Sauvegarder toutes les collections MongoDB |
| `npm run restore` | Restaurer depuis un dossier de backup |
| `npm run create-admin` | Créer un administrateur interactif |

## Intégration continue gratuite

GitHub Actions exécute les vérifications sur les pushes vers `main` et `develop`,
les pull requests, ainsi que sur lancement manuel et chaque jour ouvré. Le workflow installe les
dépendances verrouillées, vérifie la syntaxe de tous les fichiers JavaScript,
lance les tests unitaires sur Node.js 22 et 24 et vérifie les dépendances
contre les avis de sécurité npm avec des runners GitHub-hosted.

Ce dépôt est privé : les exécutions consomment les minutes incluses dans le
forfait GitHub du propriétaire du dépôt. Elles ne sont donc gratuites que dans
la limite de l'allocation mensuelle; l'usage au-delà peut être facturé si les
dépenses Actions sont autorisées. Vérifier **Settings → Billing and licensing →
Budgets and alerts** pour surveiller l'usage et configurer un budget.

Les tests automatisés ne nécessitent pas de base de données ni de secrets. Les
tests réels qui nécessitent MongoDB ou des identifiants ne sont donc pas lancés
dans ce workflow sans service de test dédié.

Le workflow `Secret scan` existant utilise également un runner GitHub-hosted et
compte dans la même allocation du forfait. Le workflow `CodeQL` analyse le code
JavaScript à chaque pull request et chaque semaine. `Dependency review` bloque
une pull request qui introduit une dépendance avec une vulnérabilité haute ou
critique.

## Mises à jour de dépendances vulnérables

Dependabot vérifie quotidiennement les dépendances npm (`package.json` et
`package-lock.json`) et les versions de GitHub Actions. Il ouvre des pull
requests de mise à jour; les mises à jour npm mineures et correctives sont
regroupées pour limiter le nombre de pull requests. Chaque pull request passe
par les tests CI. Les mises à jour mineures et correctives de Dependabot sont
mises en auto-merge uniquement une fois toutes les protections de branche
satisfaites. Les mises à jour majeures restent à examiner par un mainteneur.

Pour que GitHub ouvre également des pull requests dédiées lorsqu'une
vulnérabilité connue est détectée, un administrateur doit activer la **Dependency
graph**, **Dependabot alerts** et **Dependabot security updates** dans
**Settings → Security → Code security and analysis**. La configuration dans
`.github/dependabot.yml` active les mises à jour planifiées, mais ne peut pas
activer ces réglages de sécurité du dépôt.

Dependabot est un service GitHub et ne requiert pas de runner ou de workflow CI
supplémentaire pour vérifier les mises à jour. Toutefois, les pull requests
Dependabot déclenchent le workflow CI GitHub-hosted existant et utilisent les
minutes Actions incluses au forfait du dépôt privé.

L'auto-merge exige que **Allow auto-merge** soit activé dans
**Settings → General → Pull Requests**, et que les protections de `main` et
`develop` exigent les contrôles CI. Une mise à jour majeure, une vulnérabilité
sans correctif disponible, une fuite de secret ou une faiblesse de conception ne
peuvent pas être corrigées de façon fiable par une automatisation : les
workflows les signalent pour revue et correction ciblée.

## Accès admin

1. S'assurer que l'email est dans `ALLOWED_ADMIN_EMAILS` dans `.env`
2. Lancer `npm run fix-admin-roles`
3. En production, configurer un reverse proxy HTTPS privé vers
   `http://127.0.0.1:4001`, puis ouvrir l'URL de l'hôte admin (par exemple
   `https://admin.example.com`). Le port admin ne doit pas être exposé
   directement à Internet. Définir `ADMIN_URL` sur cette URL HTTPS pour que le
   lien « Espace pro » du site public y redirige.
   En développement, définir `ADMIN_URL=http://localhost:4001` et ouvrir
   `http://localhost:4001/admin/login`.
4. Se connecter — le panel redirige automatiquement les non-admins

Pour un hébergement Node.js qui ne fournit qu'un seul port (par exemple un
hébergement géré), définir `SINGLE_PORT_MODE=true`. Le fournisseur doit router
le domaine public et le domaine admin vers la même application; l'application
reconnaît l'interface admin grâce au nom d'hôte configuré dans `ADMIN_URL`.
Définir également `BASE_URL`, `ADMIN_URL`, `PORT` et `ORIGIN` avec les valeurs
de production, et inclure les deux origines HTTPS dans `ORIGIN`.

Si l'hébergement ne permet pas d'ajouter un second domaine ou sous-domaine,
définir aussi `ADMIN_PATH_MODE=true`. Dans ce mode, l'espace admin est servi
sur le même domaine à `/admin/login` et l'accès aux routes admin est déterminé
par leur chemin. `ADMIN_URL` doit être identique à `BASE_URL`, et `ORIGIN` doit
contenir l'origine HTTPS du site. Exemple :

```env
SINGLE_PORT_MODE=true
ADMIN_PATH_MODE=true
BASE_URL=https://a-kime.com
ADMIN_URL=https://a-kime.com
ORIGIN=https://a-kime.com
TRUST_PROXY=true
```

Le port `PORT` doit être celui fourni par l'hébergeur. `ADMIN_PATH_MODE` n'est
compatible qu'avec `SINGLE_PORT_MODE=true`.

Un exemple de configuration Nginx avec deux hôtes HTTPS et Certbot est
disponible dans [`documentations/NGINX-DEPLOYMENT.md`](./documentations/NGINX-DEPLOYMENT.md).

## Gestion privée des projets

Les projets de livraison interne sont stockés dans la collection `deliveryprojects`, séparée de `projects` qui reste le portfolio public. La rubrique **Projets internes** du tableau de bord est réservée aux administrateurs. Son API exige également le rôle `admin` pour chaque requête :

| Méthode | Route | Action |
|---------|-------|--------|
| `GET` | `/api/delivery-projects` | Lister les projets internes |
| `GET` | `/api/delivery-projects/:id` | Consulter détails, notes et historique |
| `POST` | `/api/delivery-projects` | Créer un projet |
| `PUT` | `/api/delivery-projects/:id` | Modifier les champs, jalons, tâches et documents |
| `POST` | `/api/delivery-projects/:id/documents` | Importer jusqu'à 10 documents sur un projet |
| `POST` | `/api/delivery-projects/:id/notes` | Ajouter une note et une entrée d'historique |
| `DELETE` | `/api/delivery-projects/:id` | Supprimer un projet |
| `GET` | `/api/delivery-projects/members` | Lister les administrateurs et éditeurs actifs assignables |

Les statuts disponibles sont `BACKLOG`, `PLANNED`, `IN_PROGRESS`, `ON_HOLD`, `COMPLETED` et `CANCELLED`. Le modèle suit aussi la priorité, les affectations, les dates, le budget, le pourcentage d'avancement, les jalons, les tâches, les documents et les références client/projet. Les changements et les notes créent des entrées dans l'historique.

Les documents sont importés en fichiers PDF, DOCX, XLSX, CSV, TXT ou image (JPG, PNG, GIF, WEBP), avec une limite de 20 Mo par fichier par défaut. Ils sont stockés sous `uploads/delivery-documents` et ne peuvent être téléchargés que par un administrateur authentifié.

## Variables d'environnement

```env
MONGODB_URI=mongodb://127.0.0.1:27017/akime
JWT_SECRET=votre_secret_long
JWT_REFRESH_SECRET=votre_refresh_secret_long
ALLOWED_ADMIN_EMAILS=admin@akime.cm,infosakime@gmail.com
PORT=4000
ADMIN_PORT=4001
ADMIN_HOST=127.0.0.1
NODE_ENV=development
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre@gmail.com
EMAIL_PASS=votre_app_password
COMPANY_EMAIL=infosakime@gmail.com
```
