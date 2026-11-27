# TP Authentification - Laravel + React

- Backend : Laravel (API REST + Sanctum)
- Frontend : React (Vite, React Router, Axios, Bootstrap)

## Lancer le backend

```
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

L'API tourne sur http://127.0.0.1:8000

## Lancer le frontend

```
cd frontend
npm install
npm run dev
```

L'application tourne sur http://localhost:5173

## Routes de l'API

| Méthode | Route         | Accès     |
|---------|---------------|-----------|
| POST    | /api/register | public    |
| POST    | /api/login    | public    |
| GET     | /api/user     | connecté  |
| POST    | /api/logout   | connecté  |
