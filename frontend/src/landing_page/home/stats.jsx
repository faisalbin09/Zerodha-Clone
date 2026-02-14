import React from 'react';

function Stats() {
    return ( 
        <div className="containter  p-5">
            <div className="row p-5">
                <div className="col-6 p-5">
                    <h2 >Trust with confidence</h2><br/>
                    <h4>Customer-first always</h4>
                    <p className='text-muted'>That's why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crores worth of equity investments.</p>
                    <h4>No spam or gimmicks</h4>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    <h4>The Zerodha universe</h4>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h4>Do better with money</h4>
                    <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>
                <div className="col-1"></div>
                <div className="col-5">
                    <img style={{width:"93%", height:"80%",paddingLeft:"20px"}} src="media/images/ecosystem.png" alt="" />
                    <div className='text-center'>
                        <a className='mx-3' href="" style={{textDecoration:"none"}}>Explore our porducts &nbsp;<i class="fa-solid fa-right-long"></i></a>
                        <a href="" style={{textDecoration:"none"}}>Try Kite demo</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;