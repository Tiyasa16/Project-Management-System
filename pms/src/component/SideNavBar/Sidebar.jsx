import React, { useState, useEffect } from "react";
import "./sidebar.css";
import SidebarItem from "./SidebarItem";

import { IMAGES } from "../../utils/constants";

const menuItems = [
  { icon: "fas fa-home", text: "Dashboard" },
  { icon: "fas fa-file", text: "Project" },
  { icon: "fas fa-person", text: "User" },
  { icon: "fas fa-thumbtack", text: "Deployment Details" },
  { icon: "fas fa-chart-line", text: "Service" }
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState(0);

  /* Detect screen */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const toggleMenu = () => {
    if (isMobile) {
      setMobileMenu(!mobileMenu);
    } else {
      setCollapsed(!collapsed);
    }
  };

  return (
    <>
      {/* MOBILE TOP NAVBAR */}
      {isMobile && (
        <div className="mobile-topbar">
          <div className="mobile-logo">
            <div className="logo-container">
                     <img src={IMAGES.logo} alt="Logo" className="logo-img" />
                   </div>
            
          </div>

          <div className="mobile-hamburger" onClick={toggleMenu}>
            ☰
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      {!isMobile && (
        <div id="nav-bar" className={collapsed ? "collapsed" : ""}>
          <div id="nav-header">
            <div className="hamburger" onClick={toggleMenu}>
              ☰
            </div>

            <div id="nav-title">
             <div className="logo-container">
                     <img src={IMAGES.logo} alt="Logo" className="logo-img" />
                   </div>
            </div>
          </div>

          <hr />

          <div id="nav-content">
            {menuItems.map((item, index) => (
              <SidebarItem
                key={index}
                icon={item.icon}
                text={item.text}
                active={active === index}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* MOBILE FULLSCREEN MENU */}
      {isMobile && mobileMenu && (
        <div className="mobile-menu">
          {menuItems.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              text={item.text}
              active={active === index}
              onClick={() => {
                setActive(index);
                setMobileMenu(false);
              }}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default Sidebar;