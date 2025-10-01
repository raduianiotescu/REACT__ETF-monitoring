# ETF Monitor

A demo React + TypeScript app that simulates an ETF market feed with mocks.
Built with **Vite**, **TailwindCSS v4**, and **React Context** for state management.

##  Features
-  Authentication flow (login, protected routes, context-based user state).
- ETF Market:
  - Prices update in real time.
  - Uses `Map` internally for fast symbol lookups & updates.
- TypeScript strict mode enabled.

## Development Setup
1. Install dependencies:
   ```sh
   npm install
   ```

2. Start dev server:
   ```sh
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. Build for production:
   ```sh
   npm run build
   ```

4. Preview production build:
   ```sh
   npm run preview
   ```

## Architectural proposal mockup (using Figma)

![alt text](image.png)

## Demo

![alt text](image-1.png)