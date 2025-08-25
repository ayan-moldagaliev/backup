// libraries
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
// components
import App from 'components/App';
// styles
import 'styles/index.scss';

import { store } from 'slices';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
