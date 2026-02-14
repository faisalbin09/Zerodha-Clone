import React from 'react';

function RightSection({imageURL, productName, productDesc, tryDemo, learnMore,googlePlay, appStore }) {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 px-5 py-5 mt-5">
                <h1>{productName}</h1>
                    <p>{productDesc}</p>
                    <div>
                        <a href={learnMore}style={{textDecoration:"none"}} >Learn More➜</a>
                    </div>   
                </div>
                <div className="col-6 p-5">
                    <img src={imageURL} alt="" />
                </div>
            </div>
        </div>
     );
}

export default RightSection;