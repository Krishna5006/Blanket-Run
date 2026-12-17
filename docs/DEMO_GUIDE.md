# Blanket Run - Demo Guide

This guide walks you through the complete demo workflow to showcase all features.

## Starting the App

### Local Development

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

### Demo Mode

The app starts in **demo mode** by default, using in-memory mock data. No AWS setup required.

You'll see a "Demo Mode" badge in the header and a warning that all data is fictional.

## Demo Workflow

### 1. Home Page - View Donations

**URL**: `http://localhost:5173/`

You'll see:
- 3 sample donations from different donors
- Status badges (Available, Partially claimed, Fully claimed)
- Item quantities showing available vs total
- Stats cards showing donation counts by status

**Actions to try:**
- Click on any donation to see details
- Note that contact addresses are hidden (shown as "[Hidden until claimed]")
- Only area/neighborhood is visible for privacy
- Click "Claim Items" button on an available donation

### 2. Add a Donation

**URL**: `http://localhost:5173/add-donation`

**Steps:**
1. Click "Add Donation" button on home page
2. Fill in donor information:
   - Name: "Test Donor"
   - Email: "test@example.com"
   - Phone: "(555) 999-8888"
3. Fill in pickup location:
   - Address: "789 Test Street"
   - Area: "Test District"
4. Add item quantities:
   - Jackets: 5
   - Blankets: 10
5. Add optional notes: "Test donation for demo"
6. Click "Create Donation"

**Result:**
- Redirected to home page
- New donation appears at the top of the list
- Status shows as "Available"

### 3. Shelter Requests Page

**URL**: `http://localhost:5173/shelters`

You'll see:
- 2 sample shelter requests
- Requested items with quantities
- Delivery areas
- Status indicators

**What to observe:**
- Requested vs Remaining counts
- Contact details are hidden until claimed
- Notes from shelters about delivery times

### 4. Add a Shelter Request

**URL**: `http://localhost:5173/add-shelter-request`

**Steps:**
1. Click "Add Request" button
2. Fill in shelter information:
   - Name: "Test Shelter"
   - Email: "shelter@example.com"
   - Phone: "(555) 777-6666"
3. Fill in delivery location:
   - Address: "321 Shelter Road"
   - Area: "Test Area"
4. Add item quantities needed:
   - Jackets: 15
   - Gloves: 20
5. Add notes: "Accepting deliveries 9 AM - 5 PM"
6. Click "Create Request"

**Result:**
- Redirected to shelters page
- New request appears with "Open" status
- All requested quantities show in "Remaining"

### 5. Claim a Run (Core Feature)

**URL**: `http://localhost:5173/claim`

**Steps:**
1. Click "Claim Run" in navigation
2. Select volunteer: "Alex Chen" (or any volunteer)
3. Select pickup donation: "Sarah Johnson (Sample) - Downtown"
4. Select item type: "Jackets" (shows available quantity)
5. Enter quantity: 3 (must be ≤ available)
6. Select destination shelter: "Hope Shelter (Sample) - Central District"
7. Review pickup and delivery information
8. Click "✓ Claim Run"

**Result:**
- Success message appears
- Auto-redirects to Delivery Status page after 2 seconds
- Claim appears in "Active Runs" section

**What happened behind the scenes:**
- Donation quantities updated (available decreased, claimed increased)
- Claim created with status "Claimed"
- Full contact details now visible to volunteer
- Activity log entry created

### 6. Delivery Status - Confirm Pickup

**URL**: `http://localhost:5173/delivery`

You'll see your claimed run with:
- Pickup details with FULL contact information (phone, email, address)
- Delivery details with FULL contact information
- Status: "Claimed"

**Steps:**
1. Find your active claim
2. Click "✓ Confirm Pickup" button
3. Confirm in the modal dialog

**Result:**
- Status changes to "Picked up" 🎉
- Timestamps show when claimed and picked up
- Donation quantities updated (claimed → pickedUp)
- Activity log records pickup confirmation
- "Mark Delivered" button now available

### 7. Delivery Status - Mark Delivered

**Steps:**
1. In the same claim card
2. Click "✓ Mark Delivered" button
3. Confirm delivery in modal

**Result:**
- Status changes to "Delivered" ✅
- Claim moves to "Completed Deliveries" section
- Shelter request quantities updated (delivered increases, remaining decreases)
- Activity log records delivery completion
- Full workflow complete!

### 8. Activity Log

**URL**: `http://localhost:5173/activity`

You'll see:
- Complete history of all actions
- Who performed each action
- Timestamps (relative and absolute)
- Event types with icons
- Stats showing created, in-transit, delivered, and cancelled counts

**Events visible:**
- Donation created
- Shelter request created
- Claim created
- Pickup confirmed
- Delivery completed
- Any cancellations

**Features to explore:**
- Click "View details" to see raw event data
- Observe color coding by event type
- Note actor names and timestamps
- Review the complete audit trail

## Advanced Demo Scenarios

### Cancel a Claim

**When:**
- Before pickup (status is "Claimed")

**Steps:**
1. Go to Delivery Status page
2. Find a claimed (not picked up) run
3. Click "Cancel" button
4. Confirm cancellation

**Result:**
- Claim status changes to "Cancelled"
- Quantities returned to donation's available inventory
- Activity log records cancellation
- Claim moves to cancelled section

### Filter by Volunteer

**When:**
- Multiple volunteers have active runs

**Steps:**
1. Go to Delivery Status page
2. Use "Filter by Volunteer" dropdown
3. Select a specific volunteer
4. View only that volunteer's runs

### Complete End-to-End Flow

**Full cycle from start to finish:**

1. **Donor adds donation** → Donation appears with status "Available"
2. **Shelter adds request** → Request appears with status "Open"
3. **Volunteer claims items** → Both donation and request show partial status
4. **Volunteer confirms pickup** → Items marked as picked up
5. **Volunteer delivers to shelter** → Items marked as delivered
6. **Shelter request updates** → Remaining quantity decreases
7. **Activity log tracks all steps** → Complete audit trail

Repeat with different quantities to see statuses change to "Fully claimed" and "Fulfilled".

## Privacy Features to Note

### Public Listings (No Active Claim)
- Donor name visible
- Shelter name visible
- Area/neighborhood visible
- Item types and quantities visible
- **Contact details HIDDEN** (address, phone, email)

### Active Claim (Volunteer Assigned)
- **Full donor contact details** (phone, email, complete address)
- **Full shelter contact details** (phone, email, complete address)
- Only visible to the volunteer assigned to that specific claim

This ensures privacy while enabling volunteers to complete pickups and deliveries.

## Demo Data

All sample data is clearly marked with "(Sample)" suffix:
- Sarah Johnson (Sample)
- Michael Chang (Sample)
- Emily Rodriguez (Sample)
- Hope Shelter (Sample)
- Safe Haven House (Sample)

Demo volunteers:
- Alex Chen
- Maria Rodriguez
- James Wilson

## Testing Edge Cases

### Quantity Validation
1. Try claiming more items than available → Error message
2. Try claiming 0 or negative quantity → Error message

### Status Transitions
1. Try marking delivered before pickup → Button not available
2. Try cancelling after pickup → Button not available

### Empty States
1. Create a fresh instance (clear all data)
2. See empty state messages with call-to-action buttons

## Mobile Responsiveness

### Test on Different Screen Sizes

**Desktop (1024px+):**
- Side-by-side layouts for donation cards
- Full navigation labels

**Tablet (768px - 1023px):**
- Stacked card layouts
- Abbreviated navigation

**Mobile (< 768px):**
- Single column layouts
- Icon-only navigation
- Touch-friendly buttons

## Performance

The demo uses:
- Simulated API delays (300ms) for realistic UX
- In-memory data storage
- No external API calls
- Instant page navigation with React Router

## Switching to AWS Backend

To switch from demo mode to AWS:

1. Complete AWS setup (see `docs/AWS_SETUP.md`)
2. Update `.env`:
   ```
   VITE_DEMO_MODE=false
   ```
3. Implement `awsDataService.ts` with AppSync calls
4. Restart server

The UI remains identical; only the data source changes.

## Troubleshooting Demo

### "Demo Mode" badge not showing
- Check that `VITE_DEMO_MODE=true` in `.env`
- Restart dev server after changing `.env`

### Sample data not appearing
- Check browser console for errors
- Verify mock data service is loaded
- Try hard refresh (Cmd+Shift+R / Ctrl+Shift+F5)

### Actions not working
- Open browser console (F12)
- Look for JavaScript errors
- Check network tab for failed requests (should be none in demo mode)

### Build issues
- Run `npm install` to ensure dependencies
- Run `npm run build` to test production build
- Check Node.js version (18+ required)

## Next Steps After Demo

1. Set up AWS infrastructure (see `docs/AWS_SETUP.md`)
2. Implement real authentication
3. Add production data
4. Deploy to AWS Amplify
5. Configure custom domain
6. Set up monitoring and alerts

## Support

For issues with the demo:
1. Check console for errors
2. Verify all dependencies installed
3. Review this guide for correct steps
4. Check `README.md` for setup instructions
