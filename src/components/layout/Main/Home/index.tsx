import type { FC } from 'react';
import Achievements from 'components/layout/Main/Achievements';
import Intro from 'components/layout/Main/Intro';
import Promo from 'components/layout/Main/Promo';
import Recommendation from 'components/layout/Main/Recommendation';
import CalculatorBlock from 'components/shared/CalculatorBlock';
import MobileApp from 'components/shared/MobileApp';
import Navigation from 'components/shared/Navigation';

type HomeProps = {};
const Home: FC<HomeProps> = () => (
  <>
    <Intro />
    <Navigation from="header" />
    <Recommendation />
    <CalculatorBlock />
    <MobileApp />
    <Achievements />
    <Promo />
  </>
);

export default Home;
