/* eslint-disable no-magic-numbers */
import { type FC, useState } from 'react';
import { animated, useSpring } from '@react-spring/web';
import RangeInput from 'components/shared/CalculatorBlock/Calculator/RangeInput';
import { useDebounce } from 'hooks/useDebounce';
import styles from 'components/shared/CalculatorBlock/Calculator/Calculator.module.scss';

const LOAN = {
  MIN: 200_000,
  MAX: 4_000_000,
  STEP: 10_000,
  DEFAULT: 200_000,
};
const TERM = {
  MIN: 6,
  MAX: 36,
  STEP: 1,
  DEFAULT: 6,
};
const DEBOUNCE_DELAY = 300;

interface CalculatorProps {
  percentage?: number;
}

export const Calculator: FC<CalculatorProps> = ({ percentage }) => {
  const [loanValue, setLoanValue] = useState<number>(LOAN.DEFAULT);
  const [termValue, setTermValue] = useState<number>(TERM.DEFAULT);

  const debouncedLoan = useDebounce(loanValue, DEBOUNCE_DELAY);
  const debouncedTerm = useDebounce(termValue, DEBOUNCE_DELAY);

  const monthlyPayment = Math.round(
    (debouncedLoan / debouncedTerm)
      * (percentage ? 1 + percentage / 100 : 1),
  );

  const { animatedValue } = useSpring({
    from: { animatedValue: 0 },
    to: { animatedValue: monthlyPayment },
    config: { tension: 170, friction: 26 },
  });

  return (
    <div className={styles.calculator__wrapper}>
      <div className={styles.calculator__body}>
        <div className={styles.calculator__leftSide}>
          <RangeInput
            label="Сумма микрокредита"
            unit="₸"
            {...LOAN}
            onChange={setLoanValue}
            value={loanValue}
          />
          <RangeInput
            label="Срок микрокредитования"
            unit="мес."
            {...TERM}
            onChange={setTermValue}
            value={termValue}
          />
        </div>

        <div className={styles.calculator__rightSide}>
          <span className={styles.calculator__resultHeading}>
            Ежемесячный платёж
          </span>
          <animated.span className={styles.calculator__resultTotal}>
            {animatedValue.to((val) => `${Math.round(val).toLocaleString('ru-RU')} ₸`)}
          </animated.span>
          <button className="btn-primary-calculator">Получить деньги</button>
        </div>
      </div>

      <div className={styles.calculator__footer}>
        <p>
          Расчет калькулятора произведен по ставкам, действующим при условии
          оформления финансовой защиты к микрокредиту. Не является публичной
          офертой.
        </p>
      </div>
    </div>
  );
};
