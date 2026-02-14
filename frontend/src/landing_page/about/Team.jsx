import React from 'react';

function Team() {
    return ( 
        <div className="container border-top">
            <div className="row">
                <h1 className='text-center mt-5 fs-3 '>
                    People
                </h1>
            </div>

            <div className="row  text-muted " style={{lineHeight:"1.8", fontSize:"1.2em"}}>
                <div className="col-6 mt-1 p-4 text-center">
                    <img style={{borderRadius:"100%",width:"60%"}} src="media/images/nithinKamath.jpg" alt="" />
                    <div className='text-center' >
                        <h4>Nithin Kamath</h4>
                        <h6>Founder, CEO</h6>
                    </div>
                </div>


                <div className="col-6 mt-1 p-4">
                    <p>
                        Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during 
                        his decade-long stint as a trader. Today, Zerodha has changed the landscape of the Indian 
                        broking industry.
                    </p>
                    <p>
                        He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data 
                        Advisory Committee (MDAC).
                    </p>
                    <p>
                        Playing basketball is his zen.
                    </p>
                    <p>
                        Connect on <a style={{textDecoration:"none"}} href="">HomePage</a> 
                        / <a style={{textDecoration:"none"}} href="">TradingQnA</a>
                         / <a style={{textDecoration:"none"}} href="">Twitter</a>
                    </p>
                </div>
            </div>
        </div>
     );
}

export default Team;