import {
  IsString,
  IsNumber,
  Min,
  IsBoolean,
  IsOptional,
  IsIn,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  image: string;

  @IsBoolean()
  inStock: boolean;

  @IsNumber()
  @Min(0)
  manaCost: number;

  @IsOptional()
  @IsString()
  metalType?: string;

  @IsOptional()
  @IsIn(['stick', 'wand', 'grimoire', null])
  focusType?: 'stick' | 'wand' | 'grimoire' | null;

  @IsOptional()
  @IsIn(['firearm', 'steel', null])
  weaponType?: 'firearm' | 'steel' | null;

  @IsOptional()
  @IsIn(['skeleton', 'zombie', 'ghost', 'lych', null])
  undeadType?: 'skeleton' | 'zombie' | 'ghost' | 'lych' | null;

  @IsOptional()
  @IsIn(['fire', 'water', 'earth', 'wind', null])
  elementType?: 'fire' | 'water' | 'earth' | 'wind' | null;

  @IsOptional()
  @IsBoolean()
  isInvisible?: boolean;

  @IsOptional()
  @IsBoolean()
  isHealing?: boolean;

  @IsOptional()
  @IsBoolean()
  isMassEffect?: boolean;

  @IsOptional()
  @IsBoolean()
  isReusable?: boolean;

  @IsOptional()
  @IsBoolean()
  isAntinecro?: boolean;
}
