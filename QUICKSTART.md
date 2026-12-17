# Quick Start Guide

Get Blanket Run running in 5 minutes.

## Prerequisites

- Node.js 18 or higher
- npm

## Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Open in Browser

Navigate to: `http://localhost:5173`

That's it! The app runs in demo mode with sample data.

## Try the Demo Workflow

### Complete a Delivery Run

1. **Home Page** → View available donations
2. **Click "Claim Run"** → Select volunteer "Alex Chen"
3. **Select pickup** → "Sarah Johnson (Sample) - Downtown"
4. **Select item** → "Jackets", quantity "3"
5. **Select shelter** → "Hope Shelter (Sample)"
6. **Click "Claim Run"** → Creates the run
7. **Delivery Status** → Click "Confirm Pickup"
8. **Click "Mark Delivered"** → Completes the delivery
9. **Activity Log** → See the complete history

### Add Your Own Data

1. **Add Donation** → Click "+ Add Donation", fill the form
2. **Add Shelter Request** → Click "+ Add Request", fill the form
3. **Claim a Run** → Select your new donation and shelter

## What You Get

- ✅ Fully working donation coordination system
- ✅ Sample data to explore features
- ✅ Complete workflow from donation to delivery
- ✅ Activity logging and tracking
- ✅ Responsive mobile design
- ✅ Game-style UI

## Demo Mode

The app starts in **demo mode**:
- In-memory data storage
- No AWS setup required
- Sample data included
- All features functional

## Production Setup

To deploy with real AWS backend:

1. See `docs/AWS_SETUP.md` for detailed instructions
2. Configure AWS Amplify, DynamoDB, AppSync
3. Update `.env` with AWS credentials
4. Set `VITE_DEMO_MODE=false`

## Key Files

- `src/pages/` - Screen components
- `src/services/mockDataService.ts` - Demo data layer
- `src/types/index.ts` - TypeScript definitions
- `README.md` - Full documentation
- `docs/DEMO_GUIDE.md` - Detailed demo walkthrough
- `docs/AWS_SETUP.md` - Production deployment guide

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run linter
```

## Troubleshooting

**Port 5173 already in use?**
```bash
# Kill the process and restart
killall node
npm run dev
```

**Build errors?**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

**TypeScript errors?**
```bash
# Check types without building
npm run type-check
```

## Next Steps

- 📖 Read `docs/DEMO_GUIDE.md` for complete feature walkthrough
- ☁️ Follow `docs/AWS_SETUP.md` to deploy to production
- 🎨 Customize styles in `tailwind.config.js`
- 🔧 Extend functionality in `src/services/`

## Support

Questions? Check:
1. `README.md` - Main documentation
2. `docs/DEMO_GUIDE.md` - Feature guide
3. `docs/AWS_SETUP.md` - Deployment guide
4. Browser console (F12) - Error messages
