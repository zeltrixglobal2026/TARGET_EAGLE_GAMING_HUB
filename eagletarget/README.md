⚡ Zeltrix Global - Premium Gaming Portal
The Ultimate Cyberpunk-Themed Digital Asset Storefront

Zeltrix Global is a high-performance, full-stack gaming portal built with React 19, Tailwind CSS v4, and Firebase. It features a high-contrast neon aesthetic designed specifically for the gaming community.

🚀 Key Features
Cyberpunk UI/UX: Neon-green & dark-mode design for a premium gaming feel.

Firebase Integration: Ready for Authentication and Firestore database.

Persistent Sessions: State management via LocalStorage ensures data stays even after page reloads.

Modular Components: Easily customizable code for future expansions.

Secure Download Bridge: Professional UI for file transfers and MD5 hash verification.

🛠️ Instructions for the Client (Action Required)
I have built the core architecture and professional design. To make the portal fully functional, you need to complete the following steps:

1. Game Data Entry (Firestore)
The "Armory" and "Download" pages are dynamic. You need to add your game records in Firebase Firestore with the following fields:

id: Unique string (e.g., "igi-original")

title: Game Name

image: URL for the thumbnail

version: Version number (e.g., "4.0.0")

price: Set to 0 for free or any number for premium.

2. Connect Download Button
The download logic is ready. To connect your files:

Upload your .zip files to Firebase Storage or your own server.

Ensure the file name matches the selectedGame.id used in the database.

The current path is set to /downloads/[id].zip. You can update this in GameDownload.jsx.

3. Logo & Branding
Replace the current placeholder logo with your registered brand logo in the Navbar and Footer components.

Brand name "Zeltrix Global" can be globally changed in the config.

4. Deployment
The project is built using Vite. For live deployment:

Run npm install to install dependencies.

Run npm run build to generate the production folder.

Deploy the dist folder to your preferred hosting (Vercel, Netlify, or CPanel).

📦 Tech Stack
Frontend: React.js, Tailwind CSS

Icons: Lucide-React

Backend: Firebase (Auth, Firestore)

Bundler: Vite

🛡️ Support
This is a base template with full-stack capabilities. If you need advanced payment gateway integration or custom database architecture, feel free to reach out for further development.

Developed by: Muhammad Khizar Mughal (Zeltrix Dev)