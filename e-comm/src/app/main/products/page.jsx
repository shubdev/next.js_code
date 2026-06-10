import React from 'react'
import Products from '../../../components/local/products';


const page = async () => {

    const data = await fetch("https://fakestoreapi.com/products")
    const res = await data.json()
    console.log("res", res);


    return (    
        <>
            <div className="min-h-screen bg-black p-8">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {res.map((product) => (
                        <Products key={product.id} product={product} />
                    ))}
                </div>
            </div>

        </>
    )
}

export default page