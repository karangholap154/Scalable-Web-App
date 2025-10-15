# Scalable Web App with Authentication & Dashboard

## Overview

This project is a scalable web app with:

* User registration & login (JWT authentication)
* Dashboard with CRUD for notes
* Search & filter functionality
* Protected routes

## Tech Stack

* Frontend: React.js + Tailwind CSS
* Backend: Node.js + Express + Sequelize + Postgres
* Authentication: JWT
* HTTP Client: Axios

## Setup

### Backend

1. Go to `backend/`
2. Copy `.env.example` to `.env` and fill DB credentials and JWT secret
3. Install dependencies:

   ```
   npm install
   ```
4. Start server:

   ```
   npm run dev
   ```

### Frontend

1. Go to `frontend/`
2. Install dependencies:

   ```
   npm install
   ```
3. Start React:

   ```
   npm start
   ```

## API Endpoints

* POST `/api/users/register` — register user
* POST `/api/users/login` — login user
* GET `/api/notes` — get all notes (JWT required)
* POST `/api/notes` — create note (JWT required)
* PUT `/api/notes/:id` — update note (JWT required)
* DELETE `/api/notes/:id` — delete note (JWT required)

## Postman Collection

Import `postman_collection.json` to test all APIs
