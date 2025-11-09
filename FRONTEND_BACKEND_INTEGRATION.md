# Frontend-Backend Integration Guide

## ✅ Changes Made

### 1. API Configuration
- Created `src/lib/api.ts` - Centralized API utility with base URL configuration
- Updated `env.example` to include `NEXT_PUBLIC_API_URL`
- Added `NEXT_PUBLIC_API_URL=http://localhost:4000` to `.env`

### 2. Updated Frontend Pages
All frontend pages now use the backend server instead of Next.js API routes:

#### Yield Page (`src/app/yield/page.tsx`)
- **Before:** `fetch("/api/yield")`
- **After:** `fetch("http://localhost:4000/api/yield")` (or uses `NEXT_PUBLIC_API_URL`)

#### Allocations Page (`src/app/allocations/page.tsx`)
- **Before:** `fetch("/api/allocations")`
- **After:** `fetch("http://localhost:4000/api/yield/allocations")` (or uses `NEXT_PUBLIC_API_URL`)

#### Impact Page (`src/app/impact/page.tsx`)
- **Before:** `fetch("/api/impact")`
- **After:** `fetch("http://localhost:4000/api/impact")` (or uses `NEXT_PUBLIC_API_URL`)

## 🔌 API Endpoints

The frontend now connects to these backend endpoints:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/yield` | GET | Fetch yield data |
| `/api/yield/allocations` | GET | Fetch allocation data |
| `/api/impact` | GET | Fetch all impact scores |
| `/api/impact` | POST | Calculate impact score |
| `/api/health` | GET | Health check |

## 🚀 Usage

### Environment Variable
The frontend uses `NEXT_PUBLIC_API_URL` environment variable to determine the backend URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

If not set, it defaults to `http://localhost:4000`.

### Development
1. **Start Backend:**
   ```bash
   npm run dev:server
   ```
   Backend runs on `http://localhost:4000`

2. **Start Frontend:**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

3. **Access the Application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000/api/*

### Production
For production, update `NEXT_PUBLIC_API_URL` to point to your production backend:

```env
NEXT_PUBLIC_API_URL=https://api.octaflow.com
```

## 🔄 Data Flow

```
Frontend (Next.js) → Backend (Express) → The Graph / MongoDB
     ↓                    ↓
http://localhost:3000  http://localhost:4000
```

## 📝 Response Format

All backend endpoints return a consistent response format:

```typescript
{
  success: boolean;
  data?: any;
  error?: string;
}
```

### Example Responses

**Yield Data:**
```json
{
  "success": true,
  "data": {
    "yields": [
      {
        "id": "1",
        "source": "Uniswap V3",
        "amount": "125000",
        "timestamp": "1762630922187"
      }
    ]
  }
}
```

**Allocations Data:**
```json
{
  "success": true,
  "data": {
    "allocations": [
      {
        "id": "1",
        "programId": "prog-001",
        "programName": "Ecosystem Grants",
        "amount": "50000",
        "category": "Grants",
        "timestamp": "1762631256651"
      }
    ]
  }
}
```

**Impact Data:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "programName": "Ecosystem Grants",
      "output": 85000,
      "capital": 50000,
      "engagement": 1500,
      "score": 100
    }
  ]
}
```

## 🧪 Testing

Test the integration:

```bash
# Test yield endpoint
curl http://localhost:4000/api/yield

# Test allocations endpoint
curl http://localhost:4000/api/yield/allocations

# Test impact endpoint
curl http://localhost:4000/api/impact

# Test health check
curl http://localhost:4000/api/health
```

## 🔧 Troubleshooting

### CORS Issues
The backend has CORS enabled, so cross-origin requests from the frontend should work. If you encounter CORS issues:

1. Check that the backend is running
2. Verify `NEXT_PUBLIC_API_URL` is set correctly
3. Check browser console for CORS errors

### Connection Issues
If the frontend can't connect to the backend:

1. Verify backend is running: `curl http://localhost:4000/api/health`
2. Check `.env` file has `NEXT_PUBLIC_API_URL=http://localhost:4000`
3. Restart Next.js dev server after changing `.env` file
4. Check browser console for network errors

### Data Not Loading
If data isn't loading:

1. Check backend logs for errors
2. Verify The Graph endpoint is accessible
3. Check browser network tab for failed requests
4. Verify response format matches expected structure

## 📚 Next Steps

- [ ] Add error handling UI for API failures
- [ ] Implement retry logic for failed requests
- [ ] Add loading states for better UX
- [ ] Implement caching for API responses
- [ ] Add request/response logging


