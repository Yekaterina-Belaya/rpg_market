import { TElementType } from './elementType';
import { TFocusType } from './focusType';
import { TGuildType } from './guild';
import { TUndeadType } from './undeadType';
import { TWeaponType } from './weaponType';

export interface IProduct {
  id: string;
  inStock: boolean;
  price: number;
  manaCost: number;
  title: string;
  description: string;
  image: string;

  // Опциональные поля в зависимости от гильдии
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

export interface IProductsQuery {
  guild?: TGuildType;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  // Специфичные фильтры
  weaponType?: TWeaponType;
  elementType?: TElementType;
  undeadType?: TUndeadType;
  isHealing?: boolean;
  isReusable?: boolean;
}
