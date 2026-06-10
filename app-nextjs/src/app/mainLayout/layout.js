import Navbar from '@/components/Navbar'
import React from 'react'

const layout = ({ children }) => {
    return (
        <html
            lang="en"
            className={`h-full antialiased`}
        >
            {/* this is the main page which renders all the child pages */}
            <body className="min-h-full flex flex-col">
                <Navbar />
                {children}
                {/* // this is hte nearest file called childern name page.js. */}
            </body>

        </html>
    )
}

export default layout