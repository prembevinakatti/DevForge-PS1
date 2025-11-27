// src/components/Layout.jsx
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        {children}
      </main>
      <footer className="border-t border-slate-800 text-xs text-slate-500 py-3 text-center">
        DevForge · Hybrid Vector + Graph DB · Frontend Demo
      </footer>
    </div>
  );
};

export default Layout;
