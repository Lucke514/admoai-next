# AdMoai - Mobile Ad Spot Management

A Next.js application for managing mobile advertisement spots with real-time filtering and optimistic updates.

## 🚀 How to Run Locally

**One command setup:**
```bash
npm install && npm run dev
```

Or with Docker:
```bash
docker-compose up --build
```

Access the app at http://localhost:3000

## 🛠 What I Built

A mobile ad management dashboard with two main views:
- **List View**: Filter ads by placement (home_screen, ride_summary, map_view) and status (active/inactive)
- **Create View**: Form to add new ad spots with validation

**Tech Stack**: Next.js 16, React 19, TypeScript, TanStack Query, shadcn/ui, Tailwind CSS

**Key Trade-offs:**
- Chose TanStack Query over Redux for simpler server state management
- Client-side filtering for better UX but limits scalability (~200 ads max)
- shadcn/ui over Material-UI for full customization control

**With More Time:**
- Server-side pagination and search for scalability
- Real-time updates with WebSockets
- Ad performance analytics dashboard
- Image upload with validation
- Bulk operations (activate/deactivate multiple ads)

## 📋 Challenge Completion

**Core Lane**: ✅ Completed all requirements
- List page with placement filtering and status toggle
- Create form with validation
- TypeScript strict mode with proper types
- Error handling and user feedback

**Stretch Items Implemented:**
- ✅ Search functionality (filter by title)
- ✅ Optimistic UI updates
- ✅ Responsive design
- ✅ Loading states and error boundaries
