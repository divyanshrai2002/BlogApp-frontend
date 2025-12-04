import { useState } from "react";
import axios from "axios";
import "../css/ProductForm.css";



const Form = () => {
    const [imagePreview, setImagePreview] = useState(null);
    const [photo, setPhoto] = useState(null);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [feature, setFeature] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setPhoto(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("photo", photo);
        formData.append("name", name);
        formData.append("price", price);
        formData.append("feature", feature);

        try {
            await axios.post("https://github.com/divyanshrai2002/BlogApp-backend/add-product", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            });

            alert("Product added!");
            setImagePreview(null);
            setPhoto(null);
            setName("");
            setPrice("");
            setFeature("");

        } catch (error) {
            console.error("Error:", error);
            alert("Failed to add product");
        }
    };

    return (
        <div className="form-container">
            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>
                <label>Product Photo:</label>
                <input type="file" accept="image/*" onChange={handleImageChange} />

                {imagePreview && <img src={imagePreview} alt="preview" className="preview" />}

                <label>Product Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Product Price (₹):</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

                <label>Small Feature:</label>
                <textarea value={feature} onChange={(e) => setFeature(e.target.value)} maxLength="200"></textarea>

                <button type="submit">Add Product</button>
            </form>
        </div>
    );
};

export default Form;
