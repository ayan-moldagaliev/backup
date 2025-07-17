// libraries
import type { FC } from 'react';
import GridTask from 'components/GridTask';
// assets
import ThumbIcon from 'assets/icons/thumbs_up_icon.svg?react';

const App: FC = () => (
  <>
    <h1>
      <ThumbIcon />
      Welcome to React App + TS + Vite
    </h1>
    <GridTask />
  </>
);

export default App;
