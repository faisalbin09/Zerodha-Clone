import React from 'react';

function OpenAccount() {
    return ( 
        <div className="container mt-4 p-5">
            <div className="row text-center mb-3">
                <h1 className='mt-5'>
                    Open a Zerodha Account
                </h1>
                <p className='text-muted'>
                    Mordern Platforms and apps,₹0 investments, and flat ₹20 intrady and F&O trades.
                </p>
                <button className='btn btn-primary' style={{width:"18%",height:"45px", margin:"0 auto", borderRadius:"5px", fontSize:"18px"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default OpenAccount;