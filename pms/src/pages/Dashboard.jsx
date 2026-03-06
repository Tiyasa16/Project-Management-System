import React, { useState } from "react";
import Navbar from "../component/NavBar/NavBar";
import Sidebar from "../component/SideNavBar/Sidebar";
import PieChartBox from "../component/PieChartBox";
import Hero from "../component/Hero/Hero";

const Dashboard = () => {

  const [collapsed, setCollapsed] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const handleSignUp = () => {
    setIsSignedUp(true);
  };

  return (
    <>
      <Navbar toggleSidebar={toggleSidebar} onSignUp={handleSignUp} />

      {/* <Sidebar collapsed={collapsed} /> */}
      {/* <Sidebar /> */}

      <div
        style={{
          marginLeft: collapsed ? "80px" : "240px",
          marginTop: "70px",
          padding: "20px"
        }}
      >
        {!isSignedUp && <Hero/>}
        {/* <h1>Dashboard</h1> */}
        {isSignedUp && <PieChartBox />}

      </div>
    </>
  );
};

export default Dashboard;