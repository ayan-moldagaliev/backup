// libraries
import type { FC } from 'react';
// components
import Achievements from 'components/layout/Main/Achievements';
import Intro from 'components/layout/Main/Intro';
import Promo from 'components/layout/Main/Promo';
import Recommendation from 'components/layout/Main/Recommendation';
import Breadcrumbs from 'components/shared/Breadcrumbs';
import MobileApp from 'components/shared/MobileApp';

const Main: FC = () => (
  <main className="main">
    <Intro />
    <Breadcrumbs from="header" />
    <Recommendation />
    <MobileApp />
    <Achievements />
    <Promo />
  </main>
);

export default Main;
