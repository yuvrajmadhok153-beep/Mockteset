
import React, { useEffect, useState, useContext } from "react";
import { Context } from "./context";

const Apidashboard = () => {
    const [search, setsearch] = useState("");
    const [category, setcategory] = useState("all");
    const [araydata, setaraydata] = useState([]);
    const [loader, setloader] = useState(true);

    const { addToCart } = useContext(Context);

    useEffect(() => {
        const fechdata = async () => {
            try {
                const data = await fetch("https://fakestoreapi.com/products");
                const convertdata = await data.json();
                setaraydata(convertdata);
                setloader(false);
            } catch (err) {
                console.log("Error fetching data");
            }
        };

        fechdata();
    }, []);

    const loopitems = araydata.filter((elem) => {
        const matchesSearch = search
            ? elem.title.toLowerCase().includes(search.toLowerCase())
            : true;

        const matchesCategory =
            category === "all" || elem.category === category;

        return matchesSearch && matchesCategory;
    });

    if (loader) {
        return (
            <h2 className="text-center text-xl font-semibold mt-10">
                Loading...
            </h2>
        );
    }

    return (
        <div className="text-center mt-6 px-4">
            {/* Search + Filter */}
            <div className="flex justify-center gap-3 mb-6 flex-wrap">
                <input
                    type="text"
                    placeholder="Search product..."
                    value={search}
                    onChange={(e) => setsearch(e.target.value)}
                    className="px-3 py-2 w-56 border border-gray-400 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
                />

                <select
                    value={category}
                    onChange={(e) => setcategory(e.target.value)}
                    className="px-3 py-2 border border-gray-400 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="all">All</option>
                    <option value="electronics">Electronics</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="men's clothing">Men</option>
                    <option value="women's clothing">Women</option>
                </select>
            </div>

            <div className="flex flex-wrap justify-center gap-5">
                {loopitems.length > 0 ? (
                    loopitems.map((props) => (
                        <div
                            key={props.id}
                            className="w-52 border border-gray-300 rounded-lg p-3 shadow-sm hover:shadow-md transition"
                        >
                            <img
                                src={props.image}
                                alt=""
                                className="w-full h-40 object-contain"
                            />

                            <h4 className="text-sm font-semibold mt-2 line-clamp-2">
                                {props.title}
                            </h4>

                            <p className="text-green-600 font-bold mt-1">
                                ₹{props.price}
                            </p>

                            <p className="text-gray-600 text-sm">
                                Ratings: {props.rating.rate}
                            </p>

                            {/* <button
                onClick={() => addToCart(props)}
                className="w-32 bg-blue-500 text-white text-sm capitalize p-1 mt-2 rounded-2xl hover:bg-blue-800"
              >
                Add to Cart
              </button> */}
                            <button
                                onClick={() => {
                                    addToCart(props);
                                    alert("Product added to cart 🛒");
                                }}
                                className="w-32 bg-blue-500 text-white text-sm capitalize p-1 mt-2 rounded-2xl hover:bg-blue-800"
                            >
                                Add to Cart
                            </button>
                        </div>
                    ))
                ) : (
                    <h2 className="text-gray-500 text-lg mt-10">
                        No products found 😢
                    </h2>
                )}
            </div>
        </div>
    );
};

export default Apidashboard;


