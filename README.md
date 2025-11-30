# Neon Vault - Full Stack Password Manager

## Stack
- Frontend: React (Vite) + Tailwind, Fuse.js fuzzy search, neon/dark UI.
- Backend: Node.js + Express, MongoDB via Mongoose, JWT auth, bcrypt for master password hashing.
- Crypto: AES-256-GCM with unique IV per item, per-item auth tag, optional TOTP 2FA (otplib).

## Getting started
1. Install dependencies
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
2. Configure environment
   - Copy `server/.env.example` to `server/.env` and set `MONGO_URI`, `JWT_SECRET`, `ENCRYPTION_KEY` (32-byte key as 64 hex chars) and `CLIENT_URL`.
   - Copy `client/.env.example` to `client/.env` and point `VITE_API_URL` at your backend (e.g. `http://localhost:5000`).
3. Run backend
   ```bash
   cd server
   npm run dev
   ```
4. Run frontend
   ```bash
   cd client
   npm run dev
   ```

## Features
- JWT authentication, bcrypt-hashed master password (never stored in plaintext).
- AES-256-GCM encryption for vault items and secure notes with per-item IV and auth tag.
- CRUD for vault items and notes, soft-delete trash with 30-day purge window.
- Auto-lock server-side middleware + client idle guard, password strength endpoint and generator, TOTP 2FA toggle.
- Responsive neon UI with sidebar, search-driven topbar, modal password viewer, password generator, secure note editor, and fuzzy search.
