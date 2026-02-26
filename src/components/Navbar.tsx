"use client";

import { Sidebar, SidebarCollapse, SidebarItem, SidebarItemGroup, SidebarItems } from "flowbite-react";
import { 

  HiChartPie, 
  HiExclamationCircle,
  HiClock,
  HiDocumentText,
  HiCheckCircle,
  HiBell,
  HiCog,
  HiUserCircle,
  HiPencilAlt,
  HiLogout,
  HiBriefcase
} from "react-icons/hi";
import "../styles/navbar.css";

function Navbar() {
  return (
    <Sidebar 
      aria-label="Sidebar with multi-level dropdown example"
      className="moonlight-sidebar"
    >
      <SidebarItems>
        <SidebarItemGroup className="sidebar-group">
          <SidebarItem 
            href="#" 
            icon={HiChartPie}
            className="sidebar-item"
          >
            Dashboard
          </SidebarItem>
          <SidebarItem 
            href="#" 
            icon={HiExclamationCircle}
            className="sidebar-item"
          >
            Report A problem
          </SidebarItem>
          <SidebarItem 
            href="#" 
            icon={HiClock}
            className="sidebar-item"
          >
            Pending Problems
          </SidebarItem>
          <SidebarItem 
            href="#" 
            icon={HiDocumentText}
            className="sidebar-item"
          >
            In Progress Problems
          </SidebarItem>
          <SidebarItem 
            href="#" 
            icon={HiCheckCircle}
            className="sidebar-item"
          >
            Resolved Problems
          </SidebarItem>
          <SidebarItem 
            href="#" 
            icon={HiBell}
            className="sidebar-item"
          >
            Notifications
          </SidebarItem>
          
          <SidebarCollapse 
            icon={HiCog} 
            label="Settings"
            className="sidebar-collapse"
          >
            <SidebarItem 
              icon={HiUserCircle} 
              href="#"
              className="sidebar-subitem"
            >
              Update Profile
            </SidebarItem>
            <SidebarItem 
              icon={HiClock} 
              href="#"
              className="sidebar-subitem"
            >
              History
            </SidebarItem>
            <SidebarItem 
              icon={HiPencilAlt} 
              href="#"
              className="sidebar-subitem"
            >
              Your Posts
            </SidebarItem>
            <SidebarItem 
              icon={HiBriefcase} 
              href="#"
              className="sidebar-subitem"
            >
              Become A service Provider
            </SidebarItem>
          </SidebarCollapse>
         
          <SidebarItem 
            href="#" 
            icon={HiLogout}
            className="sidebar-item logout-item"
          >
            Sign out
          </SidebarItem>
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
}

export default Navbar;