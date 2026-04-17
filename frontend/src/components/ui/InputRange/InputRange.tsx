import { FC, useState, useCallback, useEffect } from 'react';
import { InputText } from '../InputText/InputText';

interface TProps {
  onChange?: (value: { min: number; max: number }) => void;
  initialMin?: number;
  initialMax?: number;
  minLimit?: number;
  maxLimit?: number;
  placeholder?: string;
}

export const InputRange: FC<TProps> = ({
  onChange,
  initialMin = 0,
  initialMax = 100,
  minLimit = 0,
  maxLimit = 100,
  placeholder = 'Введите значение',
}) => {
  const [min, setMin] = useState<number>(initialMin);
  const [max, setMax] = useState<number>(initialMax);
  const [isTouched, setIsTouched] = useState({ min: false, max: false });

  const validateAndCorrect = useCallback(
    (newMin: number, newMax: number) => {
      let correctedMin = Math.max(minLimit, Math.min(maxLimit, newMin));
      let correctedMax = Math.max(minLimit, Math.min(maxLimit, newMax));

      if (correctedMin > correctedMax) {
        correctedMin = correctedMax;
      }

      return { min: correctedMin, max: correctedMax };
    },
    [minLimit, maxLimit]
  );

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target?.value;
    const numValue = value === '' ? minLimit : Number(value);
    if (isNaN(numValue)) return;

    const corrected = validateAndCorrect(numValue, max);
    setMin(corrected.min);
    setMax(corrected.max);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target?.value;
    const numValue = value === '' ? maxLimit : Number(value);
    if (isNaN(numValue)) return;

    const corrected = validateAndCorrect(min, numValue);
    setMin(corrected.min);
    setMax(corrected.max);
  };

  const handleBlur = useCallback(() => {
    if (onChange) {
      onChange({ min, max });
    }
  }, [min, max, onChange]);

  useEffect(() => {
    if (onChange && isTouched.min && isTouched.max) {
      onChange({ min, max });
    }
  }, [min, max, onChange, isTouched]);

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <InputText
        type="number"
        value={min}
        onChange={handleMinChange}
        onBlur={() => {
          setIsTouched((prev) => ({ ...prev, min: true }));
          handleBlur();
        }}
        placeholder={placeholder}
      />
      <span>-</span>
      <InputText
        type="number"
        value={max}
        onChange={handleMaxChange}
        onBlur={() => {
          setIsTouched((prev) => ({ ...prev, max: true }));
          handleBlur();
        }}
        placeholder={placeholder}
      />
    </div>
  );
};
