import React from 'react'

const One = async ({ params }) => {

    let { id } = await params;

    return (
        <div>this is varietyPage</div>
    )
}

export default One