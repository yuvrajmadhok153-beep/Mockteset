

import React, { useContext } from "react";
import { Context } from "./context";

const Cart = () => {

    const { cart } = useContext(Context);

    return (
        <>
            <h1 className='text-center mt-3 text-3xl text-gray-700 capitalize underline'>
                products add to cart list
            </h1>

            <ul className="mt-4 text-center">
                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="w-52 border border-gray-300 rounded-lg p-3 shadow-sm hover:shadow-md transition mt-2 ml-4"
                    >
                        <img
                            src={item.image}
                            alt=""
                            className="w-full h-40 object-contain"
                        />

                        <h4 className="text-sm font-semibold mt-2 line-clamp-2">
                            {item.title}
                        </h4>

                        <p className="text-green-600 font-bold mt-1">
                            ₹{item.price}
                        </p>

                        <p className="text-red-600 ">Remove item 🗑️</p>
                        
                    </div>
                ))}
            </ul>
        </>
    );
};

export default Cart;
