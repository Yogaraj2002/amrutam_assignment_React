import React from 'react';
import './EarningHistory.css';

const EarningHistory = () => {
  return (
    <div className="page-container">
        <div className="breadcrumb">Affiliate &gt; <span>Earning History</span></div>
        
        <div className="card">
            <div className="table-header">
                <h3>Earning History</h3>
                <div className="header-actions-right">
                    <input type="text" placeholder="Search here" className="table-search bg-gray" />
                    <button className="icon-btn">🔄</button>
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
                    <th>Earning</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><input type="checkbox"/> 1.</td>
                    <td className="product-cell"><img src="https://amrutam.co.in/cdn/shop/files/1_c5948161-260b-4911-bb31-e3f0a9a1b0ef.png?v=1717222655&width=600" className="thumb" alt=""/> Amrutam Nari Sondarya Malt <span className="badge-new">New</span></td>
                    <td>19 Oct, 2024</td>
                    <td>04 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>15%</td>
                    <td>INR 120</td>
                    <td><span className="status-paid">Paid</span></td>
                </tr>
                <tr>
                    <td><input type="checkbox"/> 2.</td>
                    <td className="product-cell"><img src="https://amrutam.co.in/cdn/shop/files/1_c5948161-260b-4911-bb31-e3f0a9a1b0ef.png?v=1717222655&width=600" className="thumb" alt=""/> Amrutam Nari Sondarya Malt</td>
                    <td>19 Oct, 2024</td>
                    <td>05 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>15%</td>
                    <td>INR 112</td>
                    <td><span className="status-paid">Paid</span></td>
                </tr>
                <tr>
                    <td><input type="checkbox"/> 3.</td>
                    <td className="product-cell"><img src="https://amrutam.co.in/cdn/shop/files/1_c5948161-260b-4911-bb31-e3f0a9a1b0ef.png?v=1717222655&width=600" className="thumb" alt=""/> Amrutam Nari Sondarya Malt</td>
                    <td>18 Oct, 2024</td>
                    <td>06 : 10 PM</td>
                    <td>AMU2344</td>
                    <td>25%</td>
                    <td>INR 82</td>
                    <td><span className="status-pending">Pending</span></td>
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

export default EarningHistory;