import React from 'react';

function Hero() {
    return ( 
        <div className="container p-5">
            <div className="row text-center mb-3">
                <img src="media/images/homeHero.png" alt="home hero image" className='mb-3' />
                <h1 className='mt-5'>
                    Invest in everything
                </h1>
                <p>
                Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
                </p>
                <button className='btn btn-primary' style={{width:"18%",height:"45px", margin:"0 auto", borderRadius:"5px", fontSize:"18px"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Hero;