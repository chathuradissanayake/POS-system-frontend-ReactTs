import { useState, useEffect } from "react";
import api from "../../../api/axios";
import Modal from "../../common/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  product: {
    id: string;
    name: string;
    category: string;
    brand: string;
    price: number;
    quantity: number;
    barcode: string;
    imageUrls: string[];
  } | null; // The product to edit, or null if no product is selected
}

const EditProductModal = ({ isOpen, onClose, onSuccess, product }: Props) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    quantity: "",
    barcode: "",
  });

  // Populate form data when the modal opens and a product is provided
  useEffect(() => {
    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: product.name,
        category: product.category,
        brand: product.brand,
        price: product.price.toString(),
        quantity: product.quantity.toString(),
        barcode: product.barcode,
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (product) {
        await api.put(`/products/${product.id}`, {
          ...formData,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
        });

        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update product");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Product">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="text"
          name="barcode"
          placeholder="Barcode"
          value={formData.barcode}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Save Changes
        </button>
      </form>
    </Modal>
  );
};

export default EditProductModal;