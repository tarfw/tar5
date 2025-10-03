# Qwen Code Project Context

## Project Overview
This is a Next.js application scaffolded with create-instant-app that uses InstantDB as the backend database. It's a full-stack application with real-time collaborative features built on top of Next.js 15, React 19, Tailwind CSS, and InstantDB.

## Technology Stack
- **Framework**: Next.js 15.4.6 (with Turbopack support)
- **Language**: TypeScript
- **Database**: InstantDB (real-time collaborative database)
- **Styling**: Tailwind CSS v4 with PostCSS
- **Runtime**: Node.js

## Project Structure
```
tar5/
├── .gitignore
├── AGENT.md
├── QWEN.md
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
├── .next/ (build output)
├── node_modules/
├── public/
│   ├── file.svg
│   └── globe.svg
└── src/
    ├── app/ (Next.js app router)
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── lib/
    │   └── db.ts (InstantDB client configuration)
    └── instant.schema.ts (InstantDB schema definition)
```

## Key Features
- Real-time collaborative todos application
- User presence tracking (who's online)
- Authentication with magic codes (via InstantDB)
- Real-time updates across clients
- Responsive UI with Tailwind CSS

## Configuration Files

### InstantDB Schema (`src/instant.schema.ts`)
- Defines the data schema with entities: `$files`, `$users`, and `todos`
- The todos entity has: text, done status, and createdAt fields
- Includes a room for real-time presence features

### InstantDB Permissions (`src/instant.perms.ts`)
- Currently empty, with example structure provided in comments
- Used to define authorization rules for data access

### Database Client (`src/lib/db.ts`)
- Initializes the InstantDB client with the app ID from environment variables
- Uses the defined schema for type safety

### Environment Variables
- `NEXT_PUBLIC_INSTANT_APP_ID` - Required InstantDB application ID

## Building and Running

### Development
- To run the development server: `npm run dev`
- This uses Next.js development server with Turbopack
- For InstantDB schema changes: `npx instant-cli push`
- To pull schema changes: `npx instant-cli pull`

### Production
- To build the application: `npm run build`
- To start the production server: `npm start`
- To lint the code: `npm run lint`

## Development Conventions
- Uses modern Next.js app router with TypeScript
- Tailwind CSS for styling with Geist font family
- InstantDB for real-time data synchronization
- Follows React 19 patterns and conventions
- Uses the `@/` alias for absolute imports from `src/`

## Key Components
- **Main App Component** (`src/app/page.tsx`): Implements a real-time todos application with presence tracking
- **Authentication**: Uses InstantDB's magic code authentication
- **Real-time Features**: Uses InstantDB rooms for presence tracking
- **Data Operations**: Uses `db.useQuery` for reading and `db.transact` for writing

## InstantDB Integration
- The application uses `@instantdb/react` for client-side operations
- Schema is defined in `instant.schema.ts` with type safety
- Data operations follow InstantDB's transaction model
- Real-time updates are handled automatically by the library
- Authentication and user management through InstantDB