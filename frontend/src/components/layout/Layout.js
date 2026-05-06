import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        {children}
      </main>
      <footer className="border-t border-gray-800 py-4 text-center text-gray-500 text-sm">
        Sports Analytics Hub © 2024 — Cricket & Football Analytics
      </footer>
    </div>
  );
};

export default Layout;
