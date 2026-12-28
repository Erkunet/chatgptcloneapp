# ChatGPT Clone

## Requirements

- Node.js 20 or newer
- MySQL 8 or compatible MariaDB
- A Gemini API key for AI responses

## Configure and run

1. Create the database and table by running `backend/db/schema.sql` in MySQL.
2. Copy `backend/.env.example` to `backend/.env` and set your database password and `GEMINI_API_KEY`.
3. In `backend`, run `npm install` and then `npm run dev`.
4. In `frontend`, run `npm install` and then `npm run dev`.
5. Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`).

The backend listens on port 3000 by default. Set `VITE_API_URL` in `frontend/.env` to change the API base URL. The health endpoint is `GET /health`.

Do not commit `.env` files or API keys.
