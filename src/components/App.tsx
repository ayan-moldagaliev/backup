// libraries
import type { FC } from 'react';
// components
import AnimationPractice from 'components/AnimationPractice';
import CSSPractice from 'components/CSSPractice';
import SCSSPractice from 'components/SCSSPractice';

const App: FC = () => (
  <>
    <CSSPractice />
    <SCSSPractice />
    <AnimationPractice />
  </>
);

export default App;
