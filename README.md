# Fingger Login System

A modern authentication system built with Next.js and Supabase, featuring a sleek UI with fingerprint-themed design elements.

## Features

- **User Authentication**: Complete login, registration, password reset flow
- **Modern UI**: Clean, responsive design with fingerprint theme
- **Supabase Integration**: Backend authentication and database storage
- **SVG Components**: Custom icons and illustrations
- **TypeScript**: Type-safe code throughout the application

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn
- Supabase account and project

### Environment Setup

Create a `.env.local` file in the root directory with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Database Structure

The application uses Supabase with the following table structure:

### profiles

| Column      | Type      | Description                       |
|-------------|-----------|-----------------------------------|
| id          | uuid      | Primary key, linked to auth.users |
| username    | text      | User's display name               |
| email       | text      | User's email address              |
| created_at  | timestamp | Account creation timestamp        |
| last_login  | timestamp | Last login timestamp              |
| is_online   | boolean   | User's online status              |

## Pages

- **/** - Login page with email/password authentication
- **/sign-up** - New user registration
- **/forgot-password** - Password recovery request
- **/reset-password** - Set new password after recovery

## Technologies

- **Next.js 15** - React framework
- **Supabase** - Backend and authentication
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **SVG Components** - Custom icons and illustrations

## License

This project is licensed under the MIT License.
