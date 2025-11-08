import React from 'react';

function Statistics({ comment }) {
    return (
        <div className='comment-style'>
            <h1>Welcome user.. this is where you can find how good it is for cooking</h1>
            <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
    )
}

export default Statistics;