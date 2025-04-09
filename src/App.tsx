// Libraries
import { type FC } from 'react';
import AutoPromo from 'components/AutoPromoBanner';
import Awards from 'components/Awards';
import Footer from 'components/layout/Footer';
import Header from 'components/layout/Header';
// Components
import Ad from 'components/PaymentAd';
import PaymentBanner from 'components/PaymentBanner';
import Recommended from 'components/Recommended';
import Shortcuts from 'components/Shortcuts';

const App: FC = () => (
  <>
    <Header />
    <div className="main-wrapper">
      <AutoPromo />
      <Shortcuts />
      <Recommended />
      <Ad />
      <Awards />
      <PaymentBanner />
      <Footer />
    </div>
  </>
);

export default App;
