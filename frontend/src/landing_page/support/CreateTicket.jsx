import React from 'react';

function CreateTicket() {
    return (
        <div className="container mt-5">
            <div className="row">
                <h1 className='fs-2 mt-5 '>To create a ticket, select a relevant topic</h1>
                <div className="col-4 mt-5 mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-solid fa-circle-plus"></i>&nbsp;Account Opening</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Online Account Opening</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Offline Account Opening</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Company, Partnership and HUF Account Opening</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">NRI Account Opening</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Charges at Zerodha</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Zerodha IDFC FIRST Bank 3-in-1 Account</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Getting Started</a><br />
                </div>

                <div className="col-4 mt-5 mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-solid fa-circle-plus"></i>&nbsp;Your Zerodha Account</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Login Credentials</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Account Modification and Segment Addition</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">DP ID and bank details</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Your Profile</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Charges at Zerodha</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Transfer and conversion of s<br />hares</a><br />
                </div>

                <div className="col-4 mt-5 mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-solid fa-chart-column"></i>&nbsp;Your Zerodha Account (continued)</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Margin/leverage, Product and Order types</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Kite Web and Mobile</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Trading FAQs</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Corporate Actions</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Sentinel</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Kite APIt</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Pi and other platform</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Stockreports+</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">GTT</a><br />
                </div>

                {/* section 2 */}
                <div className="col-4  mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-regular fa-credit-card"></i>&nbsp;Funds</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Adding Funds</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Fund Withdrawal</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">eMandates</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Adding Bank Accounts</a><br />
                </div>

                <div className="col-4  mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-solid fa-circle-notch"></i>&nbsp;Console</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Reports</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Ledger</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Portfolio</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">60 Day Challenge</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">IPO</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Referral Program</a><br />
                </div>

                <div className="col-4  mb-5 p-5">
                    <h4 className='mb-4'><i class="fa-regular fa-circle"></i>&nbsp;coin</h4>
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Understanding Mutual Funds</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">About Coin</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Buying and Selling through Coin</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Starting an SIP</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Managing your Portfolio</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Coin App</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Moving to Coin</a><br />
                    <a style={{textDecoration:"none", lineHeight:"2.6"}} href="">Government Securities</a><br />
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;