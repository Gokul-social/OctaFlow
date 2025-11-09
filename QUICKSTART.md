# OctaFlow Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
octaflow/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── yield/        # Yield tracking page
│   │   ├── allocations/  # Allocations page
│   │   └── impact/       # Impact scoring page
│   ├── components/       # Reusable UI components
│   ├── lib/              # Utilities and helpers
│   └── abis/             # Contract ABIs
├── public/               # Static assets
└── package.json          # Dependencies
```

## 🎨 Features

- ✅ Yield tracking with real-time charts
- ✅ Allocation visualization with pie charts
- ✅ Impact scoring with badges
- ✅ Dark mode theme with Jungle Green accent
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design

## 🔧 Configuration

### Environment Variables (Optional)

Create a `.env.local` file:

```env
NEXT_PUBLIC_GRAPH_ENDPOINT=https://api.thegraph.com/subgraphs/name/octaflow/demo
NEXT_PUBLIC_CHAIN_ID=1
NEXT_PUBLIC_RPC_URL=https://mainnet.infura.io/v3/YOUR_KEY
```

## 📝 Notes

- The app uses mock data by default
- Replace mock wallet connection with Wagmi in `src/components/Navbar.tsx`
- Update The Graph endpoint in `src/lib/graphClient.ts` when ready
- Replace mock Octant ABI with actual contract ABI in `src/abis/OctantABI.json`

## 🐛 Troubleshooting

### Chart not rendering?
- Ensure Recharts is properly installed: `npm install recharts`
- Check browser console for errors

### API routes not working?
- Verify Next.js API routes are properly configured
- Check network tab for API requests

### Styling issues?
- Ensure TailwindCSS is properly configured
- Run `npm run build` to check for compilation errors

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Other Platforms

The app is compatible with any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 📚 Next Steps

1. Connect to actual Octant v2 contract
2. Integrate The Graph subgraph
3. Add Wagmi wallet connection
4. Deploy to production
5. Add IPFS integration for metadata
6. Implement Proof-of-Impact NFTs

