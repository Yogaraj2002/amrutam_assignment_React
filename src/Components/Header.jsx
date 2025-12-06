import React from 'react';
import { FaBell } from "react-icons/fa6";
import { BiSearchAlt } from "react-icons/bi";
import { IoMdMail } from "react-icons/io";
import {  MdOutlineMenu, MdOutlineMenuOpen } from 'react-icons/md';
import { IoSettings } from "react-icons/io5";
import './Header.css';
import image from "../assets/me.jpg"

const Header = ({ toggleSidebar, isCollapsed }) => {
  return (
    <header className="top-header">
      <div className="logo-section">
        <h2 className="logo-text">AMRUTAM</h2>
        <div className="menu-toggle-icon" onClick={toggleSidebar}>
          {isCollapsed ? 
            <MdOutlineMenuOpen size={24} color="#3A643B" /> : 
            <MdOutlineMenu size={24} color="#3A643B" />
          }
        </div>
      </div>
      
      <div className="search-bar-container">
        <BiSearchAlt className="search-icon" size={18} color='#3A643B'/>
        <input type="text" placeholder="Search here" className="header-search" />
      </div>

      <div className="header-actions">

        <div className="icon-badge">
          <IoMdMail size={20} color="#3A643B" />
          <span className="dot"></span>
        </div>
        <div className="icon-badge">
          <FaBell size={20} color="#3A643B" />
          <span className="dot"></span>
        </div>
        
        <div className="user-profile">
          <div className="user-info">
            <span className="user-name">Dr. Liam Michael</span>
            <span className="user-role">Doctor</span>
          </div>
          <img src={image} alt="Profile" className="user-avatar" />
                
        </div>
        <IoSettings size={45} color="#3A643B" className="settings-icon"/>
      </div>
    </header>
  );
};

export default Header;