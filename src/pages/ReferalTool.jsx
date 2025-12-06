import React from 'react';
import './ReferalTool.css';

const ReferalTool = () => {
  return (
    <div className="page-container">
       <div className="breadcrumb">Affiliate &gt; Referral Tool &gt; <span>Amrutam Nari Sondarya Malt</span></div>

       <div className="card product-card">
          <h3>Product Link/Coupon</h3>
          
          <div className="form-group">
            <label>Enter the name of Product <span className="red">*</span></label>
            <select className="input-field select-input">
                <option>Amrutam Nari Sondarya Malt</option>
            </select>
            <small className="help-text">Enter or Select the name of product you want to refer to your patient.</small>
          </div>

          <div className="product-details-flex">
             <div className="product-image-container">
                <img src="https://amrutam.co.in/cdn/shop/files/1_c5948161-260b-4911-bb31-e3f0a9a1b0ef.png?v=1717222655&width=600" alt="Product" />
             </div>
             
             <div className="links-container">
                <div className="link-row">
                    <label>Product Link</label>
                    <div className="copy-input-group">
                        <input type="text" value="https://www.amrutam.global//nari-sondarya-malt?" readOnly />
                        <button className="btn-primary copy-btn">Copy</button>
                    </div>
                </div>

                <div className="link-row">
                    <label>Product Coupon Code</label>
                    <div className="copy-input-group">
                        <input type="text" value="AMU7382478" readOnly />
                        <button className="btn-primary copy-btn">Copy</button>
                    </div>
                </div>
             </div>
          </div>
          <p className="note-text">Note: Share this Link/Coupon with your patient. For every purchase someone makes using your Link/Coupon. You get credit.</p>
       </div>

       {/* Small Stats Row */}
       <div className="mini-stats-grid">
           <div className="card mini-stat">
              <span className="label">Total Referral</span>
              <div className="val-box"><span className="icon-box">📅</span> 255</div>
           </div>
           <div className="card mini-stat">
              <span className="label">Total Orders</span>
              <div className="val-box"><span className="icon-box">🔄</span> 55</div>
           </div>
           <div className="card mini-stat">
              <span className="label">Total Revenue</span>
              <div className="val-box"><span className="icon-box">💵</span> 5,540</div>
           </div>
           <div className="card mini-stat">
              <span className="label">Total Link/Coupon</span>
              <div className="val-box"><span className="icon-box">👤</span> 5</div>
           </div>
       </div>

       <div className="card discount-card">
           <h3>Cart Discount</h3>
           <div className="copy-input-group full-width">
               <input type="text" value="DRLIAM2374" readOnly />
               <button className="btn-primary copy-btn">Copy</button>
           </div>
           <p className="note-text">Note: Share this Link/Coupon with your patient. For every purchase someone makes using your Link/Coupon. You get credit.</p>
       </div>
    </div>
  );
};

export default ReferalTool;