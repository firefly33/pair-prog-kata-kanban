# Make my Kanban - NodeJS

## 📋 Description

Application de gestion de projet de type Kanban permettant de créer, modifier, déplacer et supprimer des tickets selon différents statuts. L'application est construite avec une architecture client-serveur moderne utilisant React pour le frontend et Express.js pour le backend.

## 🏗️ Architecture

```
kanban/
├── frontend/          # Application React
│   ├── app/
│   ├── public/
│   └── package.json
├── backend/           # API Express.js
│   ├── src/
│   ├── test/
│   └── package.json
└── README.md
```

## 🚀 Fonctionnalités

- ✅ **Créer des tickets** : Ajouter de nouveaux éléments au tableau Kanban
- ✅ **Déplacer des tickets** : Modifier le statut des tickets par glisser-déposer
- ✅ **Supprimer des tickets** : Retirer des éléments du tableau
- ✅ **Gestion des statuts** : Organisation par colonnes (À faire, En cours, Terminé)
- ⏳ **Affecter une personne** : Permettre d'affecter une personne à un ticket
- ✅ **API RESTful** : Communication frontend-backend structurée

![img.png](docs/web-ui.png)

## 🛠️ Technologies Utilisées

### Frontend
- **React** (v19+) - Bibliothèque JavaScript pour l'interface utilisateur
- **TailwindCSS** / **Material UI** - Stylisation et animations
- **Fetch API** - Communication avec le backend

### Backend
- **Node.js** (v22+) - Environnement d'exécution JavaScript
- **Express.js** (v4+) - Framework web minimaliste
- **CORS** - Gestion des politiques de partage de ressources
- **JSON** - Stockage des données (simulation base de données)

## 📦 Installation et Démarrage

### Prérequis
- Node.js (version 22 ou supérieure)
- npm

### Installation

1. **Cloner le projet**
```bash
git clone <url-du-repo>
cd kanban
```

2. **Installer les dépendances du backend**
```bash
cd backend
npm install
```

3. **Installer les dépendances du frontend**
```bash
cd frontend
npm install
```

### Démarrage en développement

1. **Démarrer le serveur backend** (Terminal 1)
```bash
cd backend
npm run dev
```
*Le serveur démarre sur http://localhost:8080*

2. **Démarrer l'application frontend** (Terminal 2)
```bash
cd frontend
npm run dev
```
*L'application s'ouvre sur http://localhost:5173*

## 🔗 API Endpoints

### Tickets
- `GET /api/issues` - Récupérer tous les tickets
- `GET /api/issues/:id` - Récupérer un ticket par son identifiant
- `POST /api/issues` - Créer un nouveau ticket
- `PUT /api/issues/:id` - Mettre à jour un ticket
- `DELETE /api/issues/:id` - Supprimer un ticket

### Exemple de structure d'un ticket
```json
{
  "id": "66a91161-2f9d-49fe-95b3-a907a7edc61d",
  "title": "Titre du ticket",
  "description": "Description détaillée",
  "status": "TODO|DOING|DONE"
}
```

## 🧪 Tests

### Backend
```bash
cd backend
npm run test
```

### Frontend
```bash
cd frontend
npm run test
```

## 🔧 Configuration

### Variables d'environnement

**Backend** (`.env`)
```
PORT=8080
NODE_ENV=development
```


## 🚀 Déploiement


## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request


## 👨‍💻 Auteur

Développé dans le cadre d'un entretien technique Ippon Technologie - Démonstration des compétences en développement full-stack JavaScript.

---

*Application développée avec ❤️ en JavaScript*
