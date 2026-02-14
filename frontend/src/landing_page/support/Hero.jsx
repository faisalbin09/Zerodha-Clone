import React from 'react';

function Hero() {
    return ( 
        <div className="mb-5" id='supporthero'>
            <div className="container">
            <div className="" id='supportWrapper' style={{paddingTop:"60px"}}>
                <h4>Support Portal</h4>
                <a href="">Tracking tickets</a>
            </div>
            </div>

            <div className="container">
            <div className="row" >
                <div className="supportcol col-6 p-5" style={{lineHeight:"2.6"}}>
                    <h1 className='fs-4'>Search for an answer or browse help topics to create a ticket</h1>
                    <input id='supportInput' type="text" placeholder='Eg: how do I activate F&O, why is my order getting rejected...' /><br />
                    <a href="">Track account opening</a> &nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Track segment activation</a>&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Intraday margins</a>&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Kite user manual</a>
                </div>
                <div className="supportcol col-6 p-5" style={{lineHeight:"2.3"}}>
                    <h1 className='fs-4'>Featured</h1>
                    <ol>
                        <li> <a href="">Current Takeovers and Delisting - January 2024</a></li>
                        <li><a href="">Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
                   
                    
                </div>
            </div>
            </div>
        </div>
     );
}

export default Hero;