
# Aureate Interiors | Luxury Showcase

This is your professional interior design showcase and management platform.

## How to Download and Run Locally

1. **Copy the Files**: Copy all the files from the editor into a folder on your computer.
2. **Install Node.js**: Ensure you have [Node.js](https://nodejs.org/) installed (version 18 or higher is recommended).
3. **Install Dependencies**: Open your terminal in the project folder and run:
   ```bash
   npm install
   ```
4. **Environment Setup**: The Firebase configuration is already located in `src/firebase/config.ts`.
5. **Run Development Server**: Start the local server by running:
   ```bash
   npm run dev
   ```
6. **View the Site**: Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features
- **Public Portfolio**: Designer-level gallery filtered by style and room type.
- **Admin Dashboard**: Accessible via `/admin` to manually add/edit projects and view inquiries.
- **Contact Inquiries**: Fully functional form that stores leads in Firestore.
- **SEO Optimized**: Includes Sitemap and Robots.txt for Google indexing.

## Deployment
To launch this live with your domain (`aureatedesigns.com`), push this code to GitHub and connect it to **Firebase App Hosting** in the Firebase Console.
