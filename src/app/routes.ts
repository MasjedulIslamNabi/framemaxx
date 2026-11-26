import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './components/pages/Home';
import { Services } from './components/pages/Services';
import { About } from './components/pages/About';
import { Contact } from './components/pages/Contact';
import { Portfolio } from './components/pages/Portfolio';
import { Posts } from './components/pages/Posts';
import { Pricing } from './components/pages/Pricing';
import { NotFound } from './components/pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'services', Component: Services },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'portfolio', Component: Portfolio },
      { path: 'posts', Component: Posts },
      { path: 'pricing', Component: Pricing },
      { path: '*', Component: NotFound },
    ],
  },
]);
