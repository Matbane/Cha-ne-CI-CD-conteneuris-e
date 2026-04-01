# VitalSync

Un projet de monitoring de santé conteneurisé avec Docker Compose, incluant un backend Node.js et un frontend web.

## Architecture

- **Backend**: Server Node.js avec tests de santé
- **Frontend**: Application web avec Nginx
- **Docker**: Orchestration avec Docker Compose

## Structure du projet

```
VitalSync/
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── test/
│       └── health.test.js
├── Frontend/
│   ├── index.html
│   └── nginx.conf
├── docker-compose.yml
└── .gitignore
```

## Démarrage

### Avec Docker Compose

```bash
docker-compose up
```

### Mode développement

```bash
# Backend
cd Backend
npm install
npm start

# Frontend (servir avec un serveur local)
cd Frontend
# Ouvrir index.html dans un navigateur
```

## Tests

```bash
cd Backend
npm test
```

## Licence

MIT
