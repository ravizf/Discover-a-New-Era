import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './component/Layout';
import Home from './pages/Home';
import Search from './pages/Search';
import View from './pages/View';
import { ROUTES } from './constant/endpoints';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.SEARCH} element={<Search />} />
        <Route path={ROUTES.VIEW} element={<View />} />
        {/* Fallback route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export default App;
