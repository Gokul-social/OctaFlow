# OctaFlow Backend Server

Backend API server for OctaFlow, built with Express.js, TypeScript, and MongoDB.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=4000

# The Graph Endpoint
GRAPH_URL=https://api.thegraph.com/subgraphs/name/octaflow/demo
NEXT_PUBLIC_GRAPH_ENDPOINT=https://api.thegraph.com/subgraphs/name/octaflow/demo

# MongoDB Connection (optional - server will work without it)
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/octaflow

# Environment
NODE_ENV=development
```

### 3. Run the Server

```bash
# Development mode with hot-reload
npm run dev:server

# Production mode
npm run server
```

The server will start on `http://localhost:4000` (or the port specified in `.env`).

## 📁 Project Structure

```
server/
├── index.ts                # Entry point for the backend
├── routes/
│   ├── yield.ts           # Yield & allocation data endpoints
│   ├── impact.ts          # Impact scoring endpoints
│   └── health.ts          # Health check endpoint
├── services/
│   ├── graphService.ts    # Fetch data from The Graph endpoint
│   ├── dbService.ts       # MongoDB connection & caching
│   └── impactService.ts   # Core logic for scoring
├── models/
│   └── Program.ts         # Mongoose schema for funded programs
├── utils/
│   └── logger.ts          # Basic logging utility
└── tsconfig.json          # TypeScript configuration
```

## 🛣️ API Endpoints

### Health Check
- `GET /api/health` - Returns server health status

### Yield Data
- `GET /api/yield` - Fetch yield data from The Graph
- `GET /api/yield/allocations` - Fetch allocation data from The Graph

### Impact Scoring
- `GET /api/impact` - Get all programs with impact scores
- `POST /api/impact` - Calculate impact score for a program
  - Body: `{ output: number, capital: number, engagement: number }`

## 🔧 Configuration

### MongoDB (Optional)

The server will work without MongoDB. If you want to enable database caching:

1. Set up a MongoDB instance (MongoDB Atlas recommended)
2. Add your connection string to `.env` as `MONGO_URI`
3. The server will automatically connect on startup

### The Graph

The server fetches data from The Graph subgraph. If the endpoint is unavailable, it will return mock data automatically.

## 📝 Notes

- The server uses CORS to allow requests from the frontend
- All routes return JSON responses with a `success` field
- Error responses include an `error` field with details
- Logging is handled by the logger utility (outputs to console)

## 🧪 Testing

You can test the API endpoints using curl or any HTTP client:

```bash
# Health check
curl http://localhost:4000/api/health

# Get yield data
curl http://localhost:4000/api/yield

# Calculate impact score
curl -X POST http://localhost:4000/api/impact \
  -H "Content-Type: application/json" \
  -d '{"output": 85000, "capital": 50000, "engagement": 1500}'
```

