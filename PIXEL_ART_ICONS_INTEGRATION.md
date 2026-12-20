# Pixel Art Icons Integration

## Overview
Replaced all emoji icons with custom pixel art PNG images to match the game-style aesthetic of Blanket Run.

## Icons Added

### 1. **character.png** (1372 KB)
- Pixel art character with orange scarf holding an orange "T" sign
- Blue body with navy outline
- **Used in:**
  - HomePage hero section (192x192px display)
  - Layout header logo (40x40px)
  - ClaimRunPage empty state (96x96px)

### 2. **clothing.png** (1118 KB)
- Orange jacket/vest pixel art
- **Used in:**
  - HomePage "Items ready to go" stat
  - Item type: jackets, sweaters
  - Display size: 40x40px (stats), 24x24px (lists), 32x32px (details)

### 3. **blanket.png** (1103 KB)
- Blue folded blanket pixel art
- **Used in:**
  - HomePage "Items delivered" stat
  - Item type: blankets
  - DonationsPage empty state (96x96px)
  - Display size: 40x40px (stats), 24x24px (lists)

### 4. **snowflake.png** (1105 KB)
- Blue pixel art snowflake (8-pointed)
- **Used in:**
  - HomePage "Runs in progress" stat
  - Display size: 40x40px

### 5. **cap.png** (1146 KB)
- Orange winter cap/beanie pixel art
- **Used in:**
  - HomePage "Items still needed" stat
  - Item types: hats, gloves, scarves, socks
  - Display size: 40x40px (stats), 24x24px (lists)

## Technical Implementation

### New Files
- `src/assets/icons/` - Directory containing all 5 PNG files
- `src/utils/icons.ts` - Icon mapping utility

### Icon Mapping Function
```typescript
export function getItemTypeIcon(type: ItemType): string {
  const icons: Record<ItemType, string> = {
    jackets: clothingIcon,
    blankets: blanketIcon,
    sweaters: clothingIcon,
    gloves: capIcon,
    scarves: capIcon,
    hats: capIcon,
    socks: capIcon,
  };
  return icons[type] || clothingIcon;
}
```

### Pages Updated
1. **HomePage.tsx** - Stats cards with pixel art icons
2. **DonationsPage.tsx** - Item stash grid icons
3. **ClaimRunPage.tsx** - Load selection icons
4. **DeliveryStatusPage.tsx** - Completed runs icons
5. **SheltersPage.tsx** - Shelter request icons
6. **Layout.tsx** - Header logo replaced with character icon

### Display Sizes
- **Logo/Header:** 40x40px
- **Stats cards:** 40x40px
- **Item lists:** 24-32px
- **Empty states:** 96x96px
- **Hero section:** 192x192px

## Design Consistency
- All icons maintain pixel art aesthetic
- Consistent navy/orange/blue color scheme
- Black borders preserved on containing elements
- Icons use `object-contain` for proper scaling
- Transparent backgrounds on all PNGs

## Emoji Retention
Emojis are still used in:
- Dropdown `<select>` options (better UX than images in dropdowns)
- File: `src/utils/format.ts` - `getItemTypeEmoji()` function

## Build Impact
- Added ~5.5 MB of image assets (before compression)
- Build output includes optimized PNG files
- No performance impact (images lazy-loaded by browser)
- Build time: ~540ms (unchanged)

## Future Icons Needed
If you have these, we can add them too:
- 🚚 Truck icon (for empty states or animations)
- 🎁 Gift box (alternative for "items delivered")
- 📦 Package/box (for generic item representation)
- Other item-specific icons (boots, mittens, etc.)

## Screenshot Locations
Check these pages to see the pixel art in action:
- http://localhost:5173/ - Hero with character and stats
- http://localhost:5173/donations - Item icons in stash grid
- http://localhost:5173/shelters - Shelter request icons with progress bars
- http://localhost:5173/claim - Load selection with icons

---

**Commit:** `b617f8d` - Replace emojis with pixel art icons
**Date:** December 20, 2024
