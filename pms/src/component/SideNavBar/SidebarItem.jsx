import React from "react";

const SidebarItem = ({ icon, text, active, onClick }) => {
  return (
    <div
      className={`nav-button ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <i className={icon}></i>
      <span>{text}</span>
    </div>
  );
};

export default SidebarItem;