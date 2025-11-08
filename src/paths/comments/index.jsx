import { dividerClasses } from '@mui/material';
import React from 'react';

function CommentPage({ comment }) {
    return (
        <div className='comment-style'>
            <h1>Welcome user..</h1>
            <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
    )
}

export default CommentPage;