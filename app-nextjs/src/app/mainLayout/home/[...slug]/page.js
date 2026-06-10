import React from 'react'

const page = ({ params }) => {

    let { slug } = params;

    console.log(slug);
    return (
        <div>here multiple params</div>
    )
}

export default page