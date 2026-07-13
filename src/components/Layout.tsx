import React from 'react';
import Header from './Header';
import Footer from './Footer';
import BasketDrawer from './BasketDrawer';
import { Outlet } from 'react-router-dom';
import { BasketProvider } from '../context/BasketContext';

export default function Layout() {
  return (
    <BasketProvider>
      <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">
        <Header />
        <main className="flex-1 w-full">
          <Outlet />
        </main>
        <Footer />
        <BasketDrawer />
      </div>
    </BasketProvider>
  );
}
