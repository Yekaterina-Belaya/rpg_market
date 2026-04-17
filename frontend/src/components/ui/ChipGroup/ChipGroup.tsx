import { FC } from 'react';
import { Chip, TChip } from '../Chip/Chip';
import styles from './ChipGroup.module.scss';

type TProps = {
  chips: TChip[];
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void;
};

export const ChipGroup: FC<TProps> = ({ chips, onClick }) => {
  return (
    <div className={styles.chipGroup}>
      {chips.map((c) => (
        <Chip
          label={c.label}
          onClick={onClick}
          icon={c.icon || undefined}
          variant="primary"
          size="large"
          key={'chip-' + c.label}
        ></Chip>
      ))}
    </div>
  );
};
