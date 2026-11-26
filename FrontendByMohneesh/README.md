# ShopMe Paper Co. — School Stationery E-Commerce

A boutique MERN stack school stationery storefront featuring spiral planners, dot-grid notebooks, mini memos, pastel highlighters, and desk essentials.

## Local Development

1. **Backend (`Backend/`)**
   - Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
   - Install & seed 32 school stationery products:
     ```bash
     cd Backend
     npm install
     npm run seed
     npm start
     ```

2. **Frontend (`FrontendByMohneesh/`)**
   - Install & run Vite dev server (automatically proxies `/api` to `http://localhost:5000`):
     ```bash
     cd FrontendByMohneesh
     npm install
     npm run dev
     ```

## Production Deployment

- **Backend (Render / Railway / Fly.io)**: Deploy `Backend/` with `npm start` and set `MONGO_URI`, `JWT_SECRET`, `PORT`, and `CLIENT_URL` (your deployed frontend domain).
- **Frontend (Vercel / Netlify)**: Deploy `FrontendByMohneesh/` with build command `npm run build`, output directory `dist`, and environment variable `VITE_API_URL=https://your-backend-domain/api`. SPA rewrites are preconfigured in `vercel.json`.
