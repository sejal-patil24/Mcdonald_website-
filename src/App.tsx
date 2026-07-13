/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import Offers from './pages/Offers';
import Rewards from './pages/Rewards';
import Locations from './pages/Locations';
import AppPromo from './pages/AppPromo';
import About from './pages/About';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="confirmation" element={<Confirmation />} />
          <Route path="offers" element={<Offers />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="locations" element={<Locations />} />
          <Route path="app" element={<AppPromo />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </Router>
  );
}
