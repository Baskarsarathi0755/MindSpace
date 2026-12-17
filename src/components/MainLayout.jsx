
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
  return (
    <div className="dashboard-layout">
      <header className="app-header">
        <Sidebar />
        <Navbar />
      </header>

      <main className="main-content">
        <section className="dashboard-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default MainLayout;
