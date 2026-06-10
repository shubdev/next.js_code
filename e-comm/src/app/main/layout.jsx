import React from 'react'

const layout = ({ children }) => {

    return (

        <div>
            <html
                lang="en"
                className={`h-full antialiased`}
            >
                <body className="min-h-full flex flex-col">
                    <Navbar />
                    {children}</body>
            </html>
        </div>
    )
}

export default layout
