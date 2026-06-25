# RemoveBG Pro Changelog

## Production Fix Pass

### Frontend

- Added `client/vite.config.js` so Vite consistently uses the React plugin.
- Added React imports across JSX files where needed for compatibility with classic JSX transforms.
- Fixed indentation in the background removal action row.
- Updated UI copy from ClipDrop to remove.bg.
- Enabled React Router future flags to remove development console warnings.
- Kept Netlify and Vercel SPA routing config.

### Backend

- Replaced the ClipDrop integration with remove.bg.
- Added `server/src/services/removeBgService.js`.
- Removed `server/src/services/clipdropService.js`.
- Updated image processing controller imports to use the remove.bg service.
- Changed required API key from `CLIPDROP_API_KEY` to `REMOVE_BG_API_KEY`.
- Fixed ESM environment loading by loading `server/.env` before importing the Express app.
- Added clearer Cloudinary environment validation.
- Added clearer Cloudinary upload failure messages.
- Added Multer upload error handling for file-size and upload failures.
- Updated Render environment variable config.

### Project Setup

- Updated root `install:all` script so root dev dependencies are installed before running both apps.
- Updated documentation to reference remove.bg, Cloudinary, and the required environment variables.
- Kept `.env` excluded from the final package.
