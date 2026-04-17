export class CreateProductDto {
  id: string;
  inStock: boolean;
  price: number;
  manaCost: number;
  title: string;
  description: string;
  image: string;
  metalType?: string; // warrior
  focusType?: TFocusType; // mage
  weaponType?: TWeaponType; // warrior
  undeadType?: TUndeadType; // necromancer
  elementType?: TElementType; // mage
  isInvisible?: boolean; // не warrior
  isHealing?: boolean; // priest
  isMassEffect?: boolean; // не warrior
  isReusable?: boolean; // все
  isAntinecro?: boolean; // mage, priest
}
