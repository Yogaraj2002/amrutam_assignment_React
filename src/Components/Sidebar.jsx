import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {  MdDashboard, MdPeople, MdCalendarToday, MdOutlineAssignment, MdChatBubbleOutline, MdAccountBalanceWallet} from 'react-icons/md';
import { FaHandHoldingMedical, FaHandshake } from 'react-icons/fa';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import './Sidebar.css';

const Sidebar = ({ isCollapsed }) => {
  const [isAffiliateOpen, setIsAffiliateOpen] = useState(true);
 
 const SidebarItem = ({ to, icon: Icon, label, exact = false }) => (
    <NavLink 
      to={to} 
      className={({ isActive }) => `menu-item ${isActive ? 'active' : ''} ${isCollapsed ? 'collapsed' : ''}`}
      end={exact}
    >
        <div className="menu-item-content">
            <Icon size={22} /> 
            {!isCollapsed && <span>{label}</span>}
        </div>
    </NavLink>
  );
  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-menu">
        <div className="menu-group">
            {!isCollapsed && <p className="menu-label">Main</p>}
            
            <SidebarItem to="/dashboard" icon={MdDashboard} label="Dashboard" />
            <SidebarItem to="/patients" icon={MdPeople} label="Patients" />
            <SidebarItem to="/schedule" icon={MdCalendarToday} label="Doctor Schedule" />
            <SidebarItem to="/appointments" icon={MdOutlineAssignment} label="Appointments" />
            <SidebarItem to="/chat" icon={MdChatBubbleOutline} label="Chat" />
            <SidebarItem to="/consultation" icon={FaHandHoldingMedical} label="Consultation" />
            
            <SidebarItem to="/wallet" icon={MdAccountBalanceWallet} label="Wallet" />
            
            <div className={`menu-dropdown ${isAffiliateOpen ? 'open' : ''}`}>
                <div 
                    className={`menu-item parent ${isCollapsed ? 'collapsed' : ''}`} 
                    onClick={() => setIsAffiliateOpen(!isAffiliateOpen)}
                >
                     <div className="menu-item-content">
                        <FaHandshake size={22} /> 
                        {!isCollapsed && <span>Affiliate</span>}
                     </div>
                     {!isCollapsed && (isAffiliateOpen ? <IoIosArrowUp /> : <IoIosArrowDown />)}
                </div>
                
                {isAffiliateOpen && !isCollapsed && (
                    <div className="submenu">
                        <NavLink to="/affiliate/dashboard" className={({ isActive }) => `submenu-item ${isActive ? 'active' : ''}`}>
                            Dashboard
                        </NavLink>
                        <NavLink to="/affiliate/referral-tool" className={({ isActive }) => `submenu-item ${isActive ? 'active' : ''}`}>
                            Referral Tool
                        </NavLink>
                        <NavLink to="/affiliate/earning-history" className={({ isActive }) => `submenu-item ${isActive ? 'active' : ''}`}>
                            Earning History
                        </NavLink>
                    </div>
                )}
            </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;