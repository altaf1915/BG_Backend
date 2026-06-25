# RemoveBG Pro

RemoveBG Pro is a MERN background removal platform with a React/Vite/Tailwind frontend, Express backend, MongoDB Atlas database, JWT authentication, Cloudinary image storage, and remove.bg background removal.

## Project Analysis

### Detected And Fixed Issues

- React runtime error: JSX files could fail with `React is not defined` when the app used a classic JSX transform. Fixed by adding Vite React config and React imports where needed.
- Wrong AI API provider: backend was originally wired for ClipDrop, but the project uses `REMOVE_BG_API_KEY`. Fixed by replacing the API call with remove.bg.
- Wrong API endpoint/header: ClipDrop uses a different URL/header. Fixed to `https://api.remove.bg/v1.0/removebg` and `X-Api-Key`.
- Cloudinary error: `Must supply api_key` happens when Cloudinary env values are missing or not loaded. Fixed env loading order and added explicit Cloudinary validation.
- ESM dotenv issue: static imports can run before `dotenv.config()`. Fixed with dynamic imports after loading `server/.env`.
- Vague upload errors: Multer and Cloudinary errors now return clearer messages.
- Root setup issue: root `concurrently` dependency was not installed by the previous install script. Fixed `install:all`.
- Documentation mismatch: docs and deployment config now reference remove.bg, not ClipDrop.

## Final Project Structure

```text
removebg-pro/
  client/
    src/
      api/
      components/
      pages/
      state/
      App.jsx
      main.jsx
      styles.css
    index.html
    vite.config.js
    tailwind.config.js
    postcss.config.js
    netlify.toml
    vercel.json
    package.json
  server/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      seed/
      services/
      utils/
      app.js
      server.js
    render.yaml
    railway.json
    package.json
    .env.example
  CHANGELOG.md
  README.md
  package.json
```

## Installation Guide

### 1. Install Dependencies

From the root project folder:

```bash
npm run install:all
```

If Windows blocks npm cache access, run:

```bash
npm config set cache ./.npm-cache --location project
npm run install:all
```

### 2. Backend Environment

Create:

```text
server/.env
```

Use this template:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
REMOVE_BG_API_KEY=your_remove_bg_api_key
MAX_FILE_SIZE_MB=10
```

Important: `Must supply api_key` means Cloudinary values are missing or not loaded.

### 3. Frontend Environment

Create:

```text
client/.env
```

Use this locally:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Run Locally

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

## Exact Commands

```bash
npm run install:all
npm run dev
```

Build frontend:

```bash
npm run build --prefix client
```

Run backend only:

```bash
npm run dev --prefix server
```

Run frontend only:

```bash
npm run dev --prefix client
```

## Deployment Guide

### Vercel

1. Import the project.
2. Set root directory to `client`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add environment variable:

```env
VITE_API_URL=https://your-backend-url/api
```

### Netlify

1. Set base directory to `client`.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add environment variable:

```env
VITE_API_URL=https://your-backend-url/api
```

### Render

1. Create a Web Service from the `server` folder.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Add all backend env variables from `server/.env.example`.
5. Set `CLIENT_URL` to your deployed frontend URL.

## Remaining Manual Actions

- Add your real private values to `server/.env` and `client/.env`.
- In MongoDB Atlas, allow your IP address under Network Access.
- Confirm Cloudinary cloud name, API key, and API secret are correct.
- Confirm remove.bg API key has available credits.
- Restart backend after every `.env` change.

## Changed Files

See `CHANGELOG.md` for the complete change list.
