import React from "react";
import Dashboard from "./pages/Dashboard";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="relative isolate flex min-w-0 flex-1 flex-col overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[28rem] w-[28rem] animate-drift rounded-full bg-brand-100/70 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-[40rem] -z-10 h-96 w-96 animate-drift rounded-full bg-accent-100/60 blur-3xl [animation-delay:-8s]" />
        <Dashboard />
        <Footer />
      </div>
    </div>
  );
}

export default App;
