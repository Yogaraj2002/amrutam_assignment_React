import React from 'react';
import { FaFilter } from "react-icons/fa6";
import { BiSort } from "react-icons/bi";
import { RiMoneyDollarCircleLine, RiCoupon3Line, RiShoppingBag3Line, RiUserAddLine } from 'react-icons/ri';
import './AffiliateDashboard.css';
import { BiSearchAlt } from "react-icons/bi";
import { BsArrowRepeat } from "react-icons/bs";

const AffiliateDashboard = () => {
  return (
    <div className="page-container">
      <div className="breadcrumb">Affiliate &gt; <span>Dashboard</span></div>
      
      {/* Stats Cards Row */}
      <div className="time-filter-tabs">
        <span className="tab">Today So Far</span>
        <span className="tab">Week So Far</span>
        <span className="tab active">Month So Far</span>
        <span className="tab">Custom</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper bg-green-light">
             <RiCoupon3Line size={24} color="#3A643B" />
          </div>
          <div className="stat-info">
             <h3>Total Coupons clicks</h3>
             <div className="stat-value">255 <span className="period">/month</span></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon-wrapper bg-orange-light">
             <RiShoppingBag3Line size={24} color="#3A643B" />
          </div>
          <div className="stat-info">
             <h3>Total Orders</h3>
             <div className="stat-value">55 <span className="period">/month</span></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper bg-yellow-light">
             <RiMoneyDollarCircleLine size={24} color="#3A643B" />
          </div>
          <div className="stat-info">
             <h3>Total Revenue</h3>
             <div className="stat-value">5,540 <span className="period">/month</span></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper bg-gray-light">
             <RiUserAddLine size={24} color="#3A643B" />
          </div>
          <div className="stat-info">
             <h3>Total Link/Coupon</h3>
             <div className="stat-value">5 <span className="period">/month</span></div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="card table-card">
        <div className="table-header">
           <div className='ref'>Referral Overview</div>
            <div className="search-bar-container">
                   <BiSearchAlt className="search-icon" size={18} color='#3A643B'/>
                   <input type="text" placeholder="Search here" className="header-search" />
                 </div>
             <div className="icon-badge">
                      <BsArrowRepeat  size={20} color="#3A643B" />
                    </div>
                     <div className="icon-badge">
                      <BiSort size={20} color="#3A643B" />
                    </div>
            <div className="icon-badge">
                      <FaFilter size={20} color="#3A643B" />
                    </div>
        </div>

        <table className="clean-table">
            <thead>
                <tr>
                    <th>S. No.</th>
                    <th>Product Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Coupon/Link</th>
                    <th>Commission</th>
                    <th>Clicks</th>
                    <th>Orders</th>
                    <th>Revenue</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><input type="checkbox"/> 1.</td>
                    <td className="user-cell"><img src="https://i.pravatar.cc/150?u=1" alt=""/> Andrea Lalema <span className="badge-new">New</span></td>
                    <td>19 Oct, 2024</td>
                    <td>04 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>15%</td>
                    <td>2</td>
                    <td>2</td>
                    <td>345</td>
                </tr>
                <tr>
                    <td><input type="checkbox"/> 2.</td>
                    <td className="user-cell"><img src="https://i.pravatar.cc/150?u=2" alt=""/> Smith Bruklin</td>
                    <td>19 Oct, 2024</td>
                    <td>05 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>15%</td>
                    <td>4</td>
                    <td>4</td>
                    <td>564</td>
                </tr>
                <tr>
                    <td><input type="checkbox"/> 3.</td>
                    <td className="user-cell"><img src="https://i.pravatar.cc/150?u=3" alt=""/> William Stephin</td>
                    <td>18 Oct, 2024</td>
                    <td>06 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>25%</td>
                    <td>1</td>
                    <td>1</td>
                    <td>200</td>
                </tr>
            </tbody>
        </table>
        
        <div className="pagination">
            <span>Rows per page: 8</span>
            <div className="page-controls">
                <span>1-8 of 80</span>
                <button>&lt;</button>
                <button>&gt;</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateDashboard;