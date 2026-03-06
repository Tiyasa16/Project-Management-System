import React from "react";
import "./MainLayout.css";


const MainLayout = ({ children }) => {
  return (
    <div className="main">
      {children}
    </div>
  );
};

export default MainLayout;
