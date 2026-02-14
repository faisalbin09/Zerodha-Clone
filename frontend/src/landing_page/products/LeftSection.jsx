import React from 'react';

function Leftsection({imageURL, productName, productDesc, tryDemo, learnMore,googlePlay, appStore }) {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src={imageURL} alt="" />
                </div>
                <div className="col-6 px-5 py-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDesc}</p>
                    <div>
                        <a href={tryDemo} style={{textDecoration:"none"}}>Try demo</a>
                        <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}} >Learn More➜</a>
                    </div>
                    
                    <div className='mt-3'>
                        <a href={googlePlay} style={{textDecoration:"none"}}><img src="media/images/googlePlayBadge.svg" /></a>
                        <a href={appStore}style={{marginLeft:"50px",textDecoration:"none"}}><img src="media/images/appstoreBadge.svg" /></a>
                    </div>
                    
                </div>
            </div>
        </div>
     );
}

export default Leftsection;