import React from 'react';

function Universe(imageURL) {
    return ( 
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p className='mt-3'>Extend your trading and investment experience even further with our partner platforms.</p>
            <div className="col-4 p-3 mt-5">
                <img src="media/images/smallcaseLogo.png" alt=""  />
                <p className='text-small text-muted'>Thematic investment platform</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/images/streakLogo.png" alt="" style={{width:"40%"}} />
                <p className='text-small text-muted'>Algo & strategy platform</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/images/sensibullLogo.svg" alt="" style={{width:"60%"}} />
                <p className='text-small text-muted'>Options trading platform</p>
            </div>
            <div className="col-4 p-3 mt-5 mt-5">
                <img src="media/images/zerodhaFundhouse.png" alt="" style={{width:"60%"}} />
                <p className='text-small text-muted'>Asset management</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/images/goldenpiLogo.png" alt="" style={{width:"50%"}}/>
                <p className='text-small text-muted'>Bonds trading platform</p>
            </div>
            <div className="col-4 p-3 mt-5">
                <img src="media/images/dittoLogo.png" alt="" style={{width:"35%"}}/>
                <p className='text-small text-muted'>Insurance</p>
            </div>
            <button className='btn btn-primary mt-5' style={{width:"18%",height:"45px", margin:"0 auto", borderRadius:"5px", fontSize:"18px"}}>Sign up for free</button>
        </div>
        </div>        
     );
}

export default Universe;