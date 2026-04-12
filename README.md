# Premium Cinematic Bento Portfolio 🎬✨

A high-end, premium portfolio template designed for Creative Directors, Motion Designers, and Developers. Built with **Next.js 16**, **Supabase**, **Framer Motion**, and **Lenis Smooth Scroll**.

![Portfolio Preview](public/og-image.jpg)

## 💎 Features
- **Dynamic Bento Grid:** Masonry-style layout that adapts to any image orientation.
- **Cinematic Overlays:** Browser frames, Instagram-style feeds, and dynamic video players.
- **Admin Dashboard:** Secure portal to manage projects, resume, services, testimonials, and FAQs.
- **International Ready:** Fully localized in English for a global audience.
- **Advanced UX:** Custom magic cursor and ultra-smooth Lenis scrolling.
- **Supabase Integration:** Real-time data and secure authentication with Row Level Security (RLS).
- **SEO Optimized:** Built with industry best practices for search engine visibility.

## 🚀 Tech Stack
- **Frontend:** Next.js 16 (App Router), Tailwind CSS, Framer Motion.
- **Backend:** Supabase (Auth, DB, Storage).
- **Animations:** Lenis (Smooth Scroll), Lucide Icons.

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- A Supabase account (Free tier works great!)

### 2. Installation
```bash
# Clone the repository
git clone your-repo-url

# Install dependencies
npm install
```

### 3. Database Setup (Supabase)
1. Go to your **Supabase Dashboard** and create a new project.
2. Open the **SQL Editor** in Supabase.
3. Copy the contents of `sql_update.sql` from this project and run it.
4. This will create all necessary tables and security policies.

### 4. Environment Variables
Create a file named `.env.local` in the root directory and copy the values from `.env.example`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Run the Project
```bash
npm run dev
```

---

## 🔒 Security (RLS)
This template comes with built-in **Row Level Security**.
- **Public:** Can view all portfolio items, services, and profile info.
- **Authenticated (Admin):** Full access to Create, Update, and Delete data.

---

## 📦 Deployment
Deploying to **Vercel** is highly recommended:
1. Connect your GitHub repository to Vercel.
2. Add the environment variables in the Vercel dashboard.
3. Hit Deploy!

---

## 🤝 Support
If you have any questions or need custom development, feel free to reach out via WhatsApp (link in footer).

*Created with ❤️ by Porto Creative Studio.*
