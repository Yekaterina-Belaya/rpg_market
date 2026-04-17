import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'text' })
  image: string;

  @Column({ type: 'boolean', default: false })
  inStock: boolean;

  @Column({ type: 'integer' })
  manaCost: number;

  @Column({ type: 'text', nullable: true, default: null })
  focusType: 'stick' | 'wand' | 'grimoire' | null;

  @Column({ type: 'text', nullable: true, default: null })
  weaponType: 'firearm' | 'steel' | null;

  @Column({ type: 'text', nullable: true, default: null })
  undeadType: 'skeleton' | 'zombie' | 'ghost' | 'lych' | null;

  @Column({ type: 'text', nullable: true, default: null })
  elementType: 'fire' | 'water' | 'earth' | 'wind' | null;

  @Column({ type: 'boolean', default: false })
  isInvisible: boolean;

  @Column({ type: 'boolean', default: false })
  isHealing: boolean;

  @Column({ type: 'boolean', default: false })
  isMassEffect: boolean;

  @Column({ type: 'boolean', default: false })
  isReusable: boolean;

  @Column({ type: 'boolean', default: false })
  isAntinecro: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
