# Notes App - Monorepo

A full-stack notes application with separate backend and frontend packages.

## Project Structure

```
notes-app/
├── packages/
│   ├── backend/     # Express.js API server
│   └── frontend/    # React + Vite frontend
├── package.json     # Root workspace config
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

```bash
# Install dependencies for all workspaces
npm install
```

### Development

```bash
# Run both backend and frontend in parallel
npm run dev

# Or run individually
npm run backend    # Runs on http://localhost:5000 (adjust as needed)
npm run frontend   # Runs on http://localhost:5173
```

### Build

```bash
# Build all packages
npm run build

# Build specific package
npm run build -w packages/backend
npm run build -w packages/frontend
```

## Workspace Commands

- `npm install` - Install dependencies across all workspaces
- `npm run dev --workspaces` - Run dev mode for all packages
- `npm run build --workspaces` - Build all packages
- `npm clean` - Remove all node_modules

## Useful npm Workspace Tips

```bash
# Run command in specific workspace
npm run dev -w packages/backend

# Install package in specific workspace
npm install axios -w packages/frontend

# List all workspaces
npm ls --workspaces
```

## Frontend

- Framework: React 19 + Vite
- Styling: Tailwind CSS
- HTTP Client: Axios
- Routing: React Router v7

## Backend

- Runtime: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcryptjs
- Validation: Express Validator + Joi

## License

ISC
