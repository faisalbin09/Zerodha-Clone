import React from 'react';

function NotFound() {
    return ( 
        <div className="container mt-4 p-5">
            <div className="row text-center mb-3">
                <h1 className='mt-5'>
                    404 Not found!
                </h1>
                <p className='text-muted'>
                    the page you are looking for doesnot exist.
                </p>
            </div>
        </div>
     );
}

export default NotFound;