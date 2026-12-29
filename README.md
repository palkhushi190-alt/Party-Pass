# PartyPass – Party Pass Management System

## Overview
PartyPass is a web-based Party Pass Management System designed to simplify party discovery, party management, user authentication, and profile management through a user-friendly platform.

The project currently operates as a self-contained demo using in-memory accounts, demo party data, and HTTP-only cookie-based sessions.

## Features
- User registration and authentication
- Party discovery and management
- User profile editing
- Cookie-based session management
- Demo account functionality

## Technology & Development
The application uses an npm-based development environment. Refer to the project dependencies and configuration files for the complete technology stack.

## Installation & Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000` in your browser.

Users can create an account through the `/auth` route.

## Demo Credentials

- Email: alex@example.com
- Password: password123

## Available Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Current Project Scope

Party discovery, party management, authentication, and profile editing currently use demonstration data.

New accounts and profile changes are stored in memory and reset whenever the server restarts.

## Future Enhancements
- Database integration for persistent storage
- Enhanced user and party management
- Improved security and authentication
- Deployment for public access

## Project Status
Development / Demo Version