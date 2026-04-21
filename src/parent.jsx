import React from 'react'
import { TextAlignJustify, Handbag } from 'lucide-react'
import Apidashboard from './apiproducts'
import { Link } from 'react-router-dom'

const parent = () => {
    return (
        <>
            <div className="w-full shadow-md">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                    <div className="flex items-center gap-6">
                        <TextAlignJustify size={23} className="cursor-pointer" />

                        <ul className="flex gap-6 text-sm font-medium text-gray-700">
                            <li className="hover:text-black cursor-pointer">Shop</li>
                            <li className="hover:text-black cursor-pointer">Our products</li>
                            <li className="hover:text-black cursor-pointer">Our items</li>
                        </ul>
                    </div>

                    <div className="flex items-center gap-6">
                        <ul className="flex gap-6 text-sm font-medium text-gray-700">
                            <li className="hover:text-black cursor-pointer">FAQ</li>
                            <li className="hover:text-black cursor-pointer">Blogs</li>
                            <li className="hover:text-black cursor-pointer">Contacts</li>
                        </ul>

                        <div className="cursor-pointer relative">
                            <Link to="/cart"><Handbag className="w-6 h-6" /></Link>
                        </div>
                    </div>

                </div>
            </div>

            <h1 className='text-center mt-3 text-3xl text-gray-700 capitalize underline'>our products</h1>

            <Apidashboard />
        </>

    )
}

export default parent
