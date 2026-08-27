# Tarsk — Task Management Application

A minimal, modern task management application built for control systems engineers working in power generation. Tarsk allows users to create, view, update, and delete tasks, with an overview dashboard for tracking progress and upcoming meetings.

## Tech Stack

- **Frontend:** React 18 (JavaScript) with Vite
- **Styling:** Tailwind CSS v4
- **Database & Auth:** Supabase (PostgreSQL + built-in authentication)
- **Charts:** Recharts
- **CSV Export:** PapaParse
- **Routing:** React Router DOM v6
- **Font:** Raleway (Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- A Supabase account (free tier works)

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/tarsk.git
cd tarsk
npm install
```

### 2. Configure environment

Create a `.env` file in the project root:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Find these values in your Supabase dashboard under **Settings → API**.

### 3. Set up the database

Run the following files in your Supabase SQL Editor (**Dashboard → SQL Editor → New query**), in order:

1. `schema.sql` — creates all tables and indexes
2. `seed.sql` — populates sample data (30 tasks, 5 task groups, 10 meetings)

> **Note:** The seed data uses a hardcoded user UUID. If you're using your own Supabase project, either sign up through the app first (the auto-signup trigger will create your user record), or replace the UUID in `seed.sql` with your own from the Supabase Authentication dashboard.

### 4. Set up Row Level Security

RLS is enabled on all tables to ensure users can only access their own data. The policies and an auto-signup trigger (which creates a `users` row when someone signs up via Supabase Auth) are configured in the Supabase dashboard. See the RLS policies section in `schema.sql` comments for guidance.

### 5. Run the application

```bash
npm run dev
```

The app will start on `http://localhost:5173`. Sign up with an email and password to get started.

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
tarsk/
├── public/
│   ├── vite.svg              # Favicon
│   ├── logo-icon.svg         # Logo mark
│   └── logo-full.svg         # Full logo with text
├── src/
│   ├── components/
│   │   ├── PageToggle.jsx    # Top navigation bar with page toggle
│   │   └── ProtectedRoute.jsx # Auth guard for protected pages
│   ├── context/
│   │   └── AuthContext.jsx   # Authentication state management
│   ├── lib/
│   │   └── supabaseClient.js # Supabase client initialisation
│   ├── pages/
│   │   ├── Login.jsx         # Login/signup page
│   │   ├── Overview.jsx      # Dashboard with stats, chart, calendar
│   │   └── Tasks.jsx         # Task list with CRUD operations
│   ├── App.jsx               # Root component with routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind imports and font setup
├── schema.sql                # Database table definitions and indexes
├── seed.sql                  # Sample data for development
├── .env                      # Environment variables (not committed)
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Features

### Authentication
- Split-page login layout with branding and credential fields
- Email/password sign-in and sign-up via Supabase Auth
- Auto-creation of user records on signup via database trigger
- Protected routes redirect unauthenticated users to login
- Row Level Security ensures users only access their own data

### Overview Dashboard
- Summary cards showing total tasks, completed, in progress, and overdue counts
- Completion rate donut chart with percentage centre label and legend
- Urgent tasks list showing the nearest-due incomplete tasks
- Interactive calendar with meeting indicators and click-to-view popups

### Task Management
- Paginated table displaying 10 tasks per page with navigation
- Single click to select a row, double click to view full task details
- Edit and Delete actions in the toolbar, enabled when a row is selected
- Filter tasks by status (assigned, in progress, completed)
- Download filtered tasks as a CSV file
- Create new tasks via a modal form with validation
- All changes reflect immediately on the Overview dashboard

### Navigation
- Centred pill toggle to switch between Overview and Tasks
- Profile icon and sign-out button in the top right

## Assumptions and Notable Decisions

### Technology Choices

- **React + Vite** was chosen over Next.js for fast development iteration and lightweight tooling. The app is a single-page application with no server-side rendering requirements.

- **Supabase** provides both a PostgreSQL database and authentication out of the box, eliminating the need to build and deploy a separate backend API. The frontend interacts directly with the database through Supabase's client library while maintaining secure authentication and RLS policies.

- **Tailwind CSS** enables rapid UI development with utility classes and a consistent design system without custom CSS files.

- **Recharts** integrates naturally with React's component model and supports responsive containers for the donut chart.

- **PapaParse** handles CSV generation client-side, avoiding the need for a server endpoint for file exports.

### Design Decisions

- **Black and white colour palette** was intentional for a clean, minimal, professional interface suited to an engineering environment. Avoids visual clutter and keeps focus on data.

- **No sidebar navigation** — with only two core pages, a pill toggle provides quick, clear switching without unnecessary overhead.

- **Table-based task list** is the most information-dense format for viewing multiple task attributes at once, suited to the operational nature of the use case.

- **Edit/Delete in toolbar rather than per-row** reduces visual noise. Users select a row first, then act on it, following patterns seen in professional tools like email clients.

- **Pagination at 10 records** keeps the table scannable without scrolling through large lists.

- **Calendar with meeting popups** keeps the calendar compact while surfacing schedule information on demand.

### Data Decisions

- **Task statuses** are limited to three values (`assigned`, `in_progress`, `completed`) enforced by a database check constraint.

- **Authentication is fully delegated to Supabase** — no password hashes are stored in the application's users table. A database trigger automatically creates a user record when someone signs up.

- **Row Level Security** is enabled on all tables with policies scoped to `auth.uid()`, ensuring users can only access their own data.

- **Task groups** are modelled with a many-to-many junction table, allowing a task to belong to multiple groups.

## Known Limitations

- **Task groups are not yet surfaced in the UI** — the schema supports grouping, but the frontend currently filters by status only. Ready for UI integration.

- **No password reset flow** — Supabase supports this, but the UI does not include a "Forgot password" link.

- **Desktop-first layout** — the login page is responsive, but the dashboard and task table would benefit from a mobile-specific layout.

- **Meeting CRUD** — meetings are read-only seed data. Creating, editing, and deleting meetings through the UI is not implemented.

- **No real-time sync** — the app fetches data on page load rather than using Supabase real-time subscriptions, so changes from another session require a page refresh.
