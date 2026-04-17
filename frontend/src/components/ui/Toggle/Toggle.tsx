import { FC, useState } from 'react';
import styles from './Toggle.module.scss';

type TProps = {
  onChange?: (isToggled: boolean) => void;
  defaultToggled?: boolean;
};

export const Toggle: FC<TProps> = ({ onChange, defaultToggled = false }) => {
  const [isToggled, setIsToggled] = useState(defaultToggled);

  const handleClick = () => {
    setIsToggled((prev) => !prev);
    onChange?.(isToggled);
  };

  return (
    <div className={styles.toggleContainer}>
      <div
        className={`${styles.toggle} ${isToggled ? styles.active : ''}`}
        onClick={handleClick}
      ></div>
    </div>
  );
};
