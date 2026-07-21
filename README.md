# Aurea - AI-Powered Luxury Salon Booking System

A premium salon booking experience powered by AI, featuring modern design with GSAP animations and a seamless conversational interface.

## ✨ Features

- **AI Conversational Booking**: Natural language interface to book appointments
- **Modern Design**: Luxury dark theme with violet/rose/gold color scheme
- **GSAP Animations**: Smooth, engaging animations throughout
- **Real-time Booking**: Service selection, stylist matching, calendar availability
- **Customer Dashboard**: Manage appointments and profile
- **Responsive**: Works on mobile, tablet, and desktop
- **Mock Data**: Pre-populated with services, stylists, and testimonials

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Landing page
│   ├── booking/            # Booking page
│   │   └── page.tsx
│   ├── dashboard/          # Dashboard page
│   │   └── page.tsx
│   └── api/                # API routes
│       ├── chat/           # AI chatbot endpoint
│       │   └── route.ts
│       └── booking/        # Booking endpoint
│           └── route.ts
├── components/
│   ├── sections/           # Page sections (Hero, Services, etc.)
│   ├── ui/                 # Reusable UI components (Button, Card, etc.)
│   ├── animations/         # GSAP animation utilities
│   └── ai-chatbot.tsx      # AI chatbot interface
├── lib/                    # Utilities and data
│   ├── utils.ts            # Helper functions
│   └── data.ts             # Mock data (services, stylists, etc.)
└── store/                  # State management
    └── booking.ts          # Zustand store for booking flow
```

## 🎨 Design System

- **Primary Color**: Violet (#A855F7)
- **Accent Color**: Rose (#F43F5E)
- **Secondary**: Gold (#FBBF24)
- **Theme**: Dark luxury with glassmorphism effects
- **Fonts**: 
  - Sans: Geist Sans (system font)
  - Display: Playfair Display (for headings)
  - Mono: Geist Mono (for code)

## 🧠 AI Features

The AI chatbot can help users:
- Book appointments using natural language
- Find services by category or price
- Check stylist availability
- Answer questions about the salon
- Provide personalized recommendations

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: ≥ 640px
- Desktop: ≥ 1024px

## 🔧 Development

Built with:
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP + @gsap/react (animations)
- Zustand (state management)
- React Query (data fetching)
- Lucide React (icons)
- Sonner (toast notifications)
- OpenAI API (AI backend - mocked in this version)

## 📝 Notes

This is a frontend-focused implementation with:
- Mock API endpoints that simulate responses
- Sample data for services, stylists, and bookings
- No actual database connection (uses mock data)
- AI chatbot uses rule-based responses (can be swapped for real OpenAI)

To connect to a real backend:
1. Replace mock data in `src/lib/data.ts` with API calls
2. Connect API routes to a real database (PostgreSQL, MongoDB, etc.)
3. Add authentication (Clerk, Auth0, or custom)
4. Integrate payment processing (Stripe)
5. Add real AI integration with OpenAPI/Anthropic APIs

---

Built with ✨ for a luxurious salon experience.