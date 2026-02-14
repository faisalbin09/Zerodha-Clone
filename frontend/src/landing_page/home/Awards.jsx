import React from 'react';

function Awards() {
    return ( 
        <div className="conatiner mt-5 ">
            <div className="row">
                <div className="col-6">
                    <img className='p-5' src="media/images/largestBroker.svg" alt="" />
                </div>
                <div className="col-6 p-3">
                    <h1 className='mt-5'>Largest stock broker in India</h1>
                    <p >
                        2+ million Zerodha clients contribute to over 15% of all retail 
                        order volumes in <br /> India daily by trading and investing in.
                    </p>
                    <div className="row mt-5">
                        <div className="col">
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodity Derivatives </p></li>
                                <li><p>Currency Derivatives</p></li>
                            </ul>
                        </div>
                        <div className="col">
                            <ul>
                                <li><p>Stocks and IPO's</p></li>
                                <li><p>Direct mutual Funds </p></li>
                                <li><p>Bonds and government security</p></li>
                            </ul>
                        </div>
                    </div>
                    <img className='p-4' style={{width:"80%"}} src="media/images/pressLogos.png" alt="" />
                </div>
            </div>

        </div>
     );
}

export default Awards;