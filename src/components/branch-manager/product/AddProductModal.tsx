import { useState } from "react";
import api from "../../../api/axios";
import Modal from "../../common/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddProductModal = ({ isOpen, onClose, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    quantity: "",
    barcode: "",
    imageUrls: [] as string[],
    imageInput: "",
  });

  
  // Handle input changes
  
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  
  // Add image URL
  
  const addImage = () => {
    if (!formData.imageInput.trim()) return;

    setFormData((prev) => ({
      ...prev,
      imageUrls: [...prev.imageUrls, formData.imageInput],
      imageInput: "",
    }));
  };


  // Remove image
  
  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index),
    }));
  };

  
  // Reset form
 
  const resetForm = () => {
    setFormData({
      name: "",
      brand: "",
      category: "",
      price: "",
      quantity: "",
      barcode: "",
      imageUrls: [],
      imageInput: "",
    });
  };

  
  // Submit (MATCH YOUR BACKEND DTO)
 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        barcode: formData.barcode,
        imageUrls: formData.imageUrls,
      };

      await api.post("/products", payload);

      resetForm();
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Product creation failed:", error);
      alert("Failed to add product");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Product">
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* Brand */}
        <input
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* Category */}
        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* Quantity */}
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* Barcode */}
        <input
          name="barcode"
          placeholder="Barcode"
          value={formData.barcode}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        {/* IMAGE INPUT */}
        <div className="flex gap-2">
          <input
            name="imageInput"
            placeholder="Image URL"
            value={formData.imageInput}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="button"
            onClick={addImage}
            className="bg-gray-800 text-white px-4 rounded-lg"
          >
            Add
          </button>
        </div>

        {/* IMAGE PREVIEW */}
        <div className="flex flex-wrap gap-2">
          {formData.imageUrls.map((url, index) => (
            <div key={index} className="relative">
              <img
                src={url}
                alt="product"
                className="w-16 h-16 object-cover rounded"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg"
        >
          Save Product
        </button>
      </form>
    </Modal>
  );
};

export default AddProductModal;