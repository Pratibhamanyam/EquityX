# EquityX

A stock trading platform demo: a public website, a trading dashboard and an API.

EquityX is a learning project. It is not a stock broker, prices are sample data, and no real orders are placed.

## Parts

| Folder | What it is | Address |
| --- | --- | --- |
| `frontend` | Public website (React) | http://localhost:3000 |
| `dashboard` | Trading dashboard (React) | http://localhost:3001 |
| `backend` | API (Node.js, Express, MongoDB) | http://localhost:3002 |

## Run it

Run `npm install` once in each folder. Then, in three terminals, run `npm start` inside `backend`, `dashboard` and `frontend`.

With `MONGO_URL` empty in `backend/.env`, the API uses a local database in `backend/.local-db`, filled with sample holdings and positions. To use MongoDB Atlas, copy `backend/.env.example` to `backend/.env` and set `MONGO_URL`.

The public site's dashboard demo link defaults to `http://localhost:3001/`. Set `REACT_APP_DASHBOARD_URL` when building the frontend to point it at a deployed dashboard.

## Credits

Based on the Zerodha clone course project by Apna College: https://github.com/apna-college/Zerodha
