import { useState } from "react";
import { addProduct } from "../api/api";

const AddProduct = () => {
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await addProduct(formData);
            console.log("Product added:", response.data);
            alert("Product added successfully!");
            setFormData({
                title: "",
                price: "",
                description: "",
                category: "",
                image: ""
            });
            location.href = '/';
        } catch (error) {
            console.error("Error adding product:", error);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
                <input type="text" name="price" placeholder="Price" value={formData.price} onChange={handleChange} />
                <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
                <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
                <input type="text" name="image" placeholder="Image" value={formData.image} onChange={handleChange} />
                <button type="submit">Add Product</button>
            </form>
        </div>
    )
}

export default AddProduct;
