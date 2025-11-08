import React from 'react';

function DescriptionPage({ comment }) {
    return (
        <div className='comment-style'>
            <h1>Welcome user.. This is where you can find the description of the spice</h1>
            <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
    )
}

export default DescriptionPage;