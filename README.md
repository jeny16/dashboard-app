# News Dashboard

A modern, responsive dashboard built with Next.js, React, and Tailwind CSS. This project aggregates news, weather, crypto, and country data into a single customizable interface.

---

## 📺 Live Demo

[Vercel Deployment URL](https://next-gen-task-red.vercel.app/)

## 🚀 Features

- Responsive dashboard layout for desktop and mobile
- News, weather, crypto, and country widgets
- API data loading with error handling
- Search and filtering for news and countries
- Theme switching (light/dark/system)
- User-friendly settings for API keys and preferences

### Screenshots

![Dashboard Overview](./public/placeholder.jpg)

---

## 🛠️ Technology Stack

- **Next.js** (App Router)
- **React 18**
- **Tailwind CSS**
- **TypeScript**
- **Lucide Icons**
- **Vercel** (deployment)

---

## ⚙️ Setup Instructions

1. **Clone the repository:**
2. **Install dependencies:**
   ```sh
   npm install
   # or
   pnpm install
   ```
3. **Configure environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_NEWS_API_KEY=your_news_api_key
NEXT_PUBLIC_WEATHER_API_KEY=1d4cca9c12b5462a56b4c4302a0b07b1
NEXT_PUBLIC_UNSPLASH_API_KEY=your_unsplash_key
NEXT_PUBLIC_APP_URL=http://localhost:3000

   ```
   See the section below for API key details.
4. **Run the development server:**
   ```sh
   npm run dev
   # or
   pnpm dev
   ```
5. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

- `npm run dev` / `pnpm dev` — Start development server
- `npm run build` / `pnpm build` — Build for production
- `npm run start` / `pnpm start` — Start production server
- `npm run lint` / `pnpm lint` — Lint code

---

## 📝 Known Issues / Limitations

- Some widgets may require valid API keys to display data
- Rate limits may apply for free API tiers
- No authentication or user accounts (demo only)

---

## 🌱 Future Improvements

- Add user authentication and profiles
- More widget customization options
- Improved error messages and offline support
- Enhanced accessibility and keyboard navigation

Include:
- GitHub repository link
- Live demo URL
- This README
