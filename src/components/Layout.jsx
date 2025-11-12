import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white font-sans">
      <header className="p-5 text-center border-b border-gray-800 bg-black/40 backdrop-blur-lg sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-cyan-400"> Learn with Cybersecurity Club CCOEW 💻</h1>
        <p className="text-gray-400 text-sm mt-1">Your path to mastering cybersecurity</p>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
