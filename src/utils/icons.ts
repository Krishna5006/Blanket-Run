// Icon utilities - maps item types to pixel art icons

import type { ItemType } from '@/types';

import clothingIcon from '@/assets/icons/clothing.png';
import blanketIcon from '@/assets/icons/blanket.png';
import capIcon from '@/assets/icons/cap.png';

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

// Export individual icons for direct use
export { clothingIcon, blanketIcon, capIcon };
export { default as characterIcon } from '@/assets/icons/character.png';
export { default as snowflakeIcon } from '@/assets/icons/snowflake.png';
