// libraries
import type { FC } from 'react';
// components
import AnimationPractice from 'components/AnimationPractice';
import CSSPractice from 'components/CSSPractice';
import SCSSPractice from 'components/SCSSPractice';

// lets add some comment

const App: FC = () => (
  <>
    <CSSPractice />
    <SCSSPractice />
    <AnimationPractice />
  </>
);

export default App;
