# 3D Retro Pop-Out Effect Implementation

## Overview
Added thick black borders with box-shadow depth effects to all cards, buttons, badges, and inputs throughout the Blanket Run app to match the retro game aesthetic shown in reference screenshots.

## CSS Classes Created

### .retro-card
**Purpose:** Main container cards throughout the app  
**Styling:**
- Border: 4px solid black
- Box-shadow: 8px 8px 0 0 rgba(0, 0, 0, 1)
- Hover: Reduces shadow to 6px 6px with 2px translate for pressed effect
- Transition: 0.1s ease for snappy retro feel

### .retro-button
**Purpose:** All interactive buttons  
**Styling:**
- Border: 4px solid black
- Box-shadow: 6px 6px 0 0 rgba(0, 0, 0, 1)
- Hover: Slight brightness change
- Active: Reduces shadow to 2px 2px with 4px 4px translate for pressed effect
- Transition: 0.1s ease

### .retro-badge
**Purpose:** Status badges (Delivered, Claimed, etc.)  
**Styling:**
- Border: 3px solid black
- Box-shadow: 3px 3px 0 0 rgba(0, 0, 0, 1)
- Smaller shadow for smaller elements

### .retro-input
**Purpose:** Form inputs and textareas  
**Styling:**
- Border: 3px solid black
- Box-shadow: inset 2px 2px 4px rgba(0, 0, 0, 0.1)
- Inset shadow for "carved in" effect
- Focus: 2px ring with royal blue color

## Files Modified

### Core CSS
- `src/index.css` - Added all retro CSS classes

### Components
- `src/components/Button.tsx` - Applied retro-button class by default
- `src/components/Input.tsx` - Applied retro-input class
- `src/components/Textarea.tsx` - Applied retro-input class

### Pages (Applied retro-card)
1. `src/pages/HomePage.tsx` - Stats cards, "How a run works" cards
2. `src/pages/DonationsPage.tsx` - Donation cards
3. `src/pages/SheltersPage.tsx` - Shelter request cards
4. `src/pages/AddDonationPage.tsx` - Form container card, error card
5. `src/pages/AddShelterRequestPage.tsx` - Form container card, error card
6. `src/pages/ActivityLogPage.tsx` - Activity log container, error card
7. `src/pages/DeliveryStatusPage.tsx` - Progress cards, pickup/dropoff cards, completed run cards
8. `src/pages/ClaimRunPage.tsx` - Load selection cards, shelter selection cards, quantity card

### Badges (Applied retro-badge)
- `src/pages/ActivityLogPage.tsx` - Action type badges
- `src/pages/DeliveryStatusPage.tsx` - Status badges
- `src/pages/ClaimRunPage.tsx` - "CHOSEN" badges

## Design Rationale

### Shadow Offsets
- Cards: 8px offset - largest elements, most prominent pop-out
- Buttons: 6px offset - secondary prominence, still needs to feel clickable
- Badges: 3px offset - smallest elements, subtle depth
- Inputs: Inset shadow - inverse effect to show they're "pressed in"

### Hover States
Cards reduce shadow on hover to simulate tilting toward the user

### Active States  
Buttons have pronounced translate + shadow reduction to simulate being pressed down into the page

### Color
Pure black (rgba(0, 0, 0, 1)) for maximum contrast and retro arcade feel

## Testing
- ✅ Build passes without errors
- ✅ All pages render correctly
- ✅ Interactive elements maintain functionality
- ✅ Hover and active states work smoothly
- ✅ No style conflicts with existing CSS

## Commit
Commit ebf715d: "Add 3D pop-out retro effect to all cards, buttons, badges, and inputs"

## Dev Server
Running on http://localhost:5176/
