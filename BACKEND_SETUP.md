# OctaFlow Backend Setup Guide

## 🎯 Overview

The OctaFlow backend is a standalone Express.js server that provides REST APIs for yield data, allocation data, and impact scoring. It can work with or without MongoDB for caching.

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   # Copy the example env file
   cp env.example .env
   
   # Edit .env with your values
   # - PORT: Server port (default: 4000)
   # - GRAPH_URL: The Graph subgraph endpoint
   # - MONGO_URI: MongoDB connection string (optional)
   ```

3. **Start the backend server:**
   ```bash
   # Development mode (with hot-reload)
   npm run dev:server
   
   # Production mode
   npm run server
   ```

## 🔌 API Endpoints

### Health Check
```
GET http://localhost:4000/api/health
```

### Yield Data
```
GET http://localhost:4000/api/yield
GET http://localhost:4000/api/yield/allocations
```

### Impact Scoring
```
GET http://localhost:4000/api/impact
POST http://localhost:4000/api/impact
Body: { "output": 85000, "capital": 50000, "engagement": 1500 }
```

## 🔗 Frontend Integration

Update your frontend API calls to use the backend server:

### Before (Next.js API routes):
```typescript
const res = await fetch('/api/yield');
```

### After (Backend server):
```typescript
const res = await fetch('http://localhost:4000/api/yield');
```

Or use an environment variable:
```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const res = await fetch(`${API_URL}/api/yield`);
```

## 🗄️ MongoDB Setup (Optional)

The server works without MongoDB. To enable database caching:

1. **Set up MongoDB Atlas** (or use local MongoDB)
2. **Get connection string:**
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/octaflow
   ```
3. **Add to .env:**
   ```
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/octaflow
   ```

The server will automatically connect on startup.

## 🏗️ Architecture

```
server/
├── index.ts              # Entry point
├── routes/              # API route handlers
│   ├── yield.ts        # Yield & allocation endpoints
│   ├── impact.ts       # Impact scoring endpoints
│   └── health.ts       # Health check
├── services/           # Business logic
│   ├── graphService.ts # The Graph integration
│   ├── dbService.ts    # MongoDB connection
│   └── impactService.ts # Impact calculation
├── models/             # Database models
│   └── Program.ts      # Program schema
└── utils/              # Utilities
    └── logger.ts       # Logging utility
```

## 🚀 Running Both Frontend and Backend

### Terminal 1 - Backend:
```bash
npm run dev:server
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

## 🔍 Testing

Test the API endpoints:

```bash
# Health check
curl http://localhost:4000/api/health

# Get yield data
curl http://localhost:4000/api/yield

# Get allocations
curl http://localhost:4000/api/yield/allocations

# Calculate impact score
curl -X POST http://localhost:4000/api/impact \
  -H "Content-Type: application/json" \
  -d '{"output": 85000, "capital": 50000, "engagement": 1500}'

# Get all impact data
curl http://localhost:4000/api/impact
```

## 📝 Notes

- The server uses CORS to allow requests from the frontend
- All responses include a `success` field
- Error responses include an `error` field
- The server falls back to mock data if The Graph endpoint is unavailable
- MongoDB is optional - the server works without it

## 🐛 Troubleshooting

**Server won't start:**
- Check if port 4000 is available
- Verify all dependencies are installed: `npm install`
- Check TypeScript compilation: `npx tsc --project server/tsconfig.json`

**MongoDB connection fails:**
- Verify MONGO_URI in .env is correct
- Check MongoDB network access settings
- Server will continue without MongoDB if connection fails

**GraphQL queries fail:**
- Server will automatically use mock data
- Check GRAPH_URL in .env
- Verify The Graph endpoint is accessible

