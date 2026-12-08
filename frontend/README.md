# Frontend

Next.js application for managing cars, dealers, and manufacturers.

## Requirements

- Node.js
- npm

## Install

From the project root, install all project dependencies:

```powershell
npm run setup
```

To install only frontend dependencies, run from this directory:

```powershell
npm install
```

## Run

From the project root:

```powershell
npm run dev:frontend
```

Or from this directory:

```powershell
npm run dev
```

Open http://localhost:3000.

## API configuration

The frontend uses this API URL by default:

```text
http://127.0.0.1:8000/api/v1
```

To override it, create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
```

## Available scripts

```powershell
npm run dev
npm run build
npm run start
npm run lint
```

The app uses Next.js, React, TypeScript, MUI Data Grid, and React Hook Form.
