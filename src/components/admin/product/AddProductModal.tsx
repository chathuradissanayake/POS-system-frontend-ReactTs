import { useState } from "react";

import api from "../../../api/axios";

import Modal from "../../common/Modal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddProductModal = ({
  isOpen,
  onClose,
  onSuccess,
}: Props) => {

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    company: "",
    price: "",
    quantity: "",
    barcode: "",
    imageUrls: [] as string[],
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      await api.post("/products", {
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
      });

      onSuccess();

      onClose();

    } catch (error) {

      console.error(error);

      alert("Failed to add product");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Product"
    >

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />



        <input
          type="text"
          name="category"
          placeholder="Category"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          type="text"
          name="barcode"
          placeholder="Barcode"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Save Product
        </button>

      </form>

    </Modal>
  );
};

export default AddProductModal;