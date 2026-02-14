import React from 'react';

function Pricing() {
    return ( 
        <div className="container mb-5">
            <div className="row">
                <div className="col-4">
                    <h2>Unbeatable Pricing</h2>
                    <p>we pioneered the concept of discount broking and price transperancy in India.Flat fees
                        and no hidden charges.
                    </p>
                    <a href="" style={{textDecoration:"none"}}>See Pricing &nbsp;<i class="fa-solid fa-right-long"></i></a>
                </div>
                <div className="col-3"></div>
                <div className="col-5">
                    <div className="row text-center">
                        <div className="col border p-3">
                            <h1>₹0</h1><br />
                            <p className='text-muted'>Free equity delivery and direect mutal funds.</p>
                        </div>
                        <div className="col border p-3">
                            <h1>₹20</h1><br />
                            <p className='text-muted'>Intrady and F&O.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;