import React from 'react';

function History({ comment }) {
    return (
        <div className='comment-style'>
            <h1>Welcome user.. this is where you can find its full history</h1>
            <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
    );
}

export default History;