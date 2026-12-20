# User Flow - From Zero to Sample Data

## Fresh App Launch

```
┌─────────────────────────────────────────────────────────┐
│  BLANKET RUN                                            │
│                                                         │
│  Stats:                                                 │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐      │
│  │   0    │  │   0    │  │   0    │  │   0    │      │
│  │  READY │  │ NEEDED │  │IN PROG │  │DELIVER │      │
│  └────────┘  └────────┘  └────────┘  └────────┘      │
│                                                         │
│  Buttons:                                               │
│  [ Claim a run ] [ I have items ] [ We need items ]    │
│                                                         │
│  [ 📦 Load Sample Data ]  ← NEW BUTTON                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Click "Load Sample Data"

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│         ┌──────────────────────────────┐              │
│         │  Load Sample Data?           │              │
│         │                              │              │
│         │  This will load demo         │              │
│         │  donations, shelter          │              │
│         │  requests, and claims to     │              │
│         │  help you explore how        │              │
│         │  Blanket Run works.          │              │
│         │                              │              │
│         │  Sample data includes:       │              │
│         │  • 3 donations               │              │
│         │  • 2 shelter requests        │              │
│         │  • 1 active claim            │              │
│         │  • Activity log              │              │
│         │                              │              │
│         │  [ Load Sample Data ]        │              │
│         │  [ Cancel ]                  │              │
│         └──────────────────────────────┘              │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## After Confirming

```
┌─────────────────────────────────────────────────────────┐
│  BLANKET RUN                                            │
│                                                         │
│  Stats:                                                 │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐      │
│  │  67    │  │  115   │  │   1    │  │  15    │      │
│  │  READY │  │ NEEDED │  │IN PROG │  │DELIVER │      │
│  └────────┘  └────────┘  └────────┘  └────────┘      │
│                                                         │
│  Buttons:                                               │
│  [ Claim a run ] [ I have items ] [ We need items ]    │
│                                                         │
│  (Load Sample Data button is now hidden)                │
│                                                         │
│  Donations Page: 3 donation cards visible               │
│  Shelters Page: 2 shelter request cards visible         │
│  Delivery Page: 1 active run visible                    │
│  Activity Log: Multiple activity entries                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Real Usage Flow

### Option A: Start Fresh (Zero Data)
1. User opens app
2. Sees 0/0/0/0 stats
3. Clicks "I have items" → Creates real donation
4. Stats update to show actual data
5. Never clicks "Load Sample Data"
6. App contains only real user data

### Option B: Explore First (Sample Data)
1. User opens app
2. Sees 0/0/0/0 stats
3. Clicks "📦 Load Sample Data"
4. Confirms in modal
5. Explores features with demo data
6. Understands how app works
7. Can add real data alongside sample data

## Page States

### Donations Page
**Before Sample Data:**
```
┌──────────────────────────────────────┐
│  No donations yet                     │
│  🎁                                   │
│  Be the first to donate!              │
│  [ List my items ]                    │
└──────────────────────────────────────┘
```

**After Sample Data:**
```
┌──────────────────────────────────────┐
│  Sarah Johnson (Sample)               │
│  10 jackets, 15 blankets              │
│  Downtown                             │
│  [ Claim this donation ]              │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│  Michael Chang (Sample)               │
│  5 jackets, 20 gloves, 15 hats        │
│  Westside                             │
│  [ Claim this donation ]              │
└──────────────────────────────────────┘
(+ 1 more)
```

### Shelters Page
**Before Sample Data:**
```
┌──────────────────────────────────────┐
│  No shelter requests yet              │
│  🏠                                   │
│  Be the first to post a request!      │
│  [ Post first request ]               │
└──────────────────────────────────────┘
```

**After Sample Data:**
```
┌──────────────────────────────────────┐
│  Hope Shelter (Sample)                │
│  Needs: 20 jackets, 30 blankets       │
│  Central District                     │
│  Progress: [████░░░░░░] 0% complete  │
│  [ Help this shelter ]                │
└──────────────────────────────────────┘
┌──────────────────────────────────────┐
│  Safe Haven House (Sample)            │
│  Needs: 15 jackets, 20 hats           │
│  Northside                            │
│  Progress: [░░░░░░░░░░] 0% complete  │
│  [ Help this shelter ]                │
└──────────────────────────────────────┘
```

### Activity Log
**Before Sample Data:**
```
┌──────────────────────────────────────┐
│  No activity yet                      │
│  📊                                   │
│  Actions will appear here as they     │
│  happen.                              │
└──────────────────────────────────────┘
```

**After Sample Data:**
```
┌──────────────────────────────────────┐
│  DEC 20, 2:30 PM                      │
│  Alex Chen claimed 3 jackets          │
│  [CLAIMED]                            │
├──────────────────────────────────────┤
│  DEC 18, 10:00 AM                     │
│  Hope Shelter created a request       │
│  [CREATED]                            │
├──────────────────────────────────────┤
│  DEC 19, 3:15 PM                      │
│  Sarah Johnson created a donation     │
│  [CREATED]                            │
└──────────────────────────────────────┘
```

## Key Features

### Clear Labeling
All sample data entries include "(Sample)" in their names:
- Sarah Johnson (Sample)
- Hope Shelter (Sample)
- Safe Haven House (Sample)

### Non-Intrusive
- Button only shows when sample data not loaded
- Modal requires explicit confirmation
- User can close modal and continue with zero data

### Instant Loading
- No API delays
- Data appears immediately after confirmation
- All stats update at once

### Professional UX
- Retro 3D button styling matches design
- Modal has thick borders and shadows
- Clear information hierarchy
- Friendly, conversational copy
