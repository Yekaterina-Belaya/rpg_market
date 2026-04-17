import { FC, useState } from 'react';
import Icon, { IconName } from '../Icon/Icon';
import styles from './Chip.module.scss';

export type TChip = {
  label: string;
  icon?: IconName;
  variant: 'primary' | 'secondary';
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
};

export const Chip: FC<TChip> = ({
  icon,
  label,
  onClick,
  disabled,
  variant = 'secondary',
  size = 'medium',
}) => {
  const [selected, setSelected] = useState<boolean>(false);

  const toggleSelected = (e: React.MouseEvent<HTMLDivElement>) => {
    setSelected((prev) => !prev);
    onClick?.(e);
  };

  const className = [
    styles.chip,
    icon && styles.withIcon,
    selected && styles.selected,
    disabled && styles.disabled,
    styles[variant],
    styles[size],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div onClick={toggleSelected} className={className}>
      {icon && <Icon name={icon} className={styles.icon} />}
      <span>{label}</span>
    </div>
  );
};
