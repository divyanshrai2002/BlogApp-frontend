import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/Product.css";

const Product = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // DELETE PRODUCT
    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await axios.delete(`https://github.com/divyanshrai2002/BlogApp-backend/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            // update UI
            setProducts(products.filter((item) => item.id !== id));
        } catch (err) {
            console.log(err);
        }
    };

    // FETCH PRODUCTS
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await axios.get("https://github.com/divyanshrai2002/BlogApp-backend/products", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (res.data.success) {
                    setProducts(res.data.products);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // FILTER PRODUCTS FOR SEARCH
    const filteredProducts = products.filter((item) =>
        item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <p>Loading products...</p>;

    return (
        <div className="product-container">

            {/* 🔍 Search Box */}
            <input
                type="text"
                placeholder="Search product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="searchBox"
            />

            <h2>All Products</h2>

            <div className="products-grid">
                {filteredProducts.length === 0 && <p>No products found</p>}

                {filteredProducts.map((product) => (
                    <div key={product.id} className="product-card">
                        {product.product_photo && (
                            <img
                                src={`https://github.com/divyanshrai2002/BlogApp-backend/uploads/${product.product_photo}`}
                                alt={product.product_name}
                                className="product-image"
                            />
                        )}
                        <h3>{product.product_name}</h3>
                        <p>₹{product.product_price}</p>
                        {product.small_feature && <p>{product.small_feature}</p>}

                        <button onClick={() => handleDelete(product.id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Product;
