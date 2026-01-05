# Interior Design App

A modern B2B SaaS desktop web application designed for interior designers to manage projects from client intake to closeout. Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui components.

## Features

- **Project Management**: Track projects with dynamic timelines, progress tracking, and status management
- **Task Management**: Organize and prioritize tasks with deadlines
- **Client Management**: Manage client relationships and project details
- **Dashboard**: Comprehensive overview with statistics, active projects, tasks, and meetings
- **RTL Support**: Full right-to-left layout support for Hebrew language
- **Modern UI**: Clean, consistent design with light mode support

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Material Symbols Outlined
- **Fonts**: Inter

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with RTL support
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── dashboard/           # Dashboard-specific components
│   │   ├── StatsCards.tsx
│   │   ├── ProjectsGrid.tsx
│   │   ├── TasksSection.tsx
│   │   └── MeetingsSection.tsx
│   └── layout/              # Layout components
│       ├── Sidebar.tsx
│       └── Header.tsx
├── lib/
│   └── utils.ts             # Utility functions (cn helper)
└── public/                   # Static assets
```

## Key Features

### Dashboard
- Statistics cards showing active projects, pending tasks, and upcoming deadlines
- Project grid with progress tracking and team member avatars
- Today's tasks with priority indicators
- Upcoming meetings calendar

### Navigation
- Sidebar navigation with active state indicators
- User profile section
- Quick access to all major sections

### Design System
- Consistent color palette with primary color (#2badee)
- Custom scrollbar styling
- Responsive grid layouts
- Hover effects and transitions

## Development

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## License

Private project - All rights reserved

