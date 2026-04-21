

import React, { createContext, useState } from "react";

export const Context = createContext();

const ContextProvider = (props) => {

    const [cart, setCart] = useState([]);
    const addToCart = (product) => {
        setCart((prev) => [...prev, product]);
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <Context.Provider value={{ cart, addToCart, removeFromCart }}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;