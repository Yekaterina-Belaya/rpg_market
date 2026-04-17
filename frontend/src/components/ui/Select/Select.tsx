import { FC } from 'react';

type TProps = {
  title: string;
  options: string[];
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
};

export const Select: FC<TProps> = ({ title, options, onChange, ...props }) => {
  return (
    <select name={title} id={'select-' + name} onChange={onChange} {...props}>
      {options.map((o: string) => (
        <option value={o} key={'option-' + o}>
          {o}
        </option>
      ))}
    </select>
  );
};
