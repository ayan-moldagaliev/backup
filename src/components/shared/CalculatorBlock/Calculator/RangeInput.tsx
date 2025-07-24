import { type ChangeEvent, type FC, useState } from 'react';
import { formatNumber } from 'helpers/numberFormat';
import styles from 'components/shared/CalculatorBlock/Calculator/Calculator.module.scss';

interface RangeInputProps {
  label: string;
  unit: string;
  MIN: number;
  MAX: number;
  STEP: number;
  value: number;
  onChange: (val: number) => void;
}

export const RangeInput: FC<RangeInputProps> = ({
  label,
  unit,
  MIN,
  MAX,
  STEP,
  value,
  onChange,
}) => {
  const [inputValue, setInputValue] = useState<string>(formatNumber(value));

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const num = Number(e.target.value);

    onChange(num);
    setInputValue(formatNumber(num));
  };

  return (
    <div className={styles.calculator__item}>
      <label className={styles.calculator__result}>
        <span className={styles.calculator__labelHeading}>{label}</span>
        <p className={styles.calculator__resultValue}>
          <span
            className={styles.calculator__resultInput}
          >
            {inputValue}
          </span>
          <span>
            {' '}
            {unit}
          </span>
        </p>
      </label>

      <input
        className={styles.calculator__range}
        max={MAX}
        min={MIN}
        onChange={handleSliderChange}
        step={STEP}
        type="range"
        value={value}
      />

      <span className={styles.calculator__min}>
        от
        {' '}
        {formatNumber(MIN)}
        {' '}
        {unit}
      </span>
      <span className={styles.calculator__max}>
        до
        {' '}
        {formatNumber(MAX)}
        {' '}
        {unit}
      </span>
    </div>
  );
};

export default RangeInput;
