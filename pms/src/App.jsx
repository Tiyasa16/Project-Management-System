import "./App.css";

import Footer from "./component/Footer/Footer";
import MainLayout from "./component/MainLayout";
import Sidebar from "./component/SideNavBar/Sidebar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app-wrapper">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-content">
        <MainLayout>
          <Dashboard />
        </MainLayout>
      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;