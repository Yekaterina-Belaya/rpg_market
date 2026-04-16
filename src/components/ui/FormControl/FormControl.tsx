import { FC, PropsWithChildren } from 'react';
import styles from './FormControl.module.scss';

type TProps = {
  error?: string;
  label?: string;
} & PropsWithChildren;

export const FormControl: FC<TProps> = ({ label, children, error }) => {
  return (
    <div className={styles.control}>
      <span>{label}</span>
      <div>{children}</div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
