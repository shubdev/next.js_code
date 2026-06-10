import Link from 'next/link'
import React from 'react'   

const Navbar = () => {
    return (
        <>
            <div className='flex gap-5 font-bold text-xl'>
                <Link href="/mainLayout/home">Home</Link>
                <Link href="/mainLayout/contact">Contact</Link>
                <Link href="/mainLayout/product">Product</Link>
            </div>
        </>
    )
}

export default Navbar