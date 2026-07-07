import { useEffect, useState } from "react";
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
    imageUrls?: string[];
  } | null;
}

const EditProductModal = ({
  isOpen,
  onClose,
  onSuccess,
  product,
}: Props) => {
  

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    quantity: "",
    barcode: "",
    imageUrls: [] as string[],
    imageInput: "",
  });



  // -----------------------------
  // Sync product → form (SAFE FIX)
  // -----------------------------
  useEffect(() => {
    if (!isOpen || !product) return;

    const frameId = requestAnimationFrame(() => {
      setFormData({
        name: product.name ?? "",
        category: product.category ?? "",
        brand: product.brand ?? "",
        price: String(product.price ?? ""),
        quantity: String(product.quantity ?? ""),
        barcode: product.barcode ?? "",
        imageUrls: product.imageUrls ?? [],
        imageInput: "",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [product, isOpen]);

  // -----------------------------
  // Handle input
  // -----------------------------
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // -----------------------------
  // Image handling
  // -----------------------------
  const addImage = () => {
    if (!formData.imageInput.trim()) return;

    setFormData((prev) => ({
      ...prev,
      imageUrls: [...prev.imageUrls, prev.imageInput],
      imageInput: "",
    }));
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index),
    }));
  };

  // -----------------------------
  // Submit
  // -----------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!product) return;

      await api.put(`/products/${product.id}`, {
        name: formData.name,
        category: formData.category,
        brand: formData.brand,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        barcode: formData.barcode,
        imageUrls: formData.imageUrls,
      });

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to update product");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Product">
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          placeholder="Brand"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          type="number"
          placeholder="Price"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          type="number"
          placeholder="Quantity"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="barcode"
          value={formData.barcode}
          onChange={handleChange}
          placeholder="Barcode"
          className="w-full border p-3 rounded-lg"
        />

        {/* IMAGE INPUT */}
        <div className="flex gap-2">
          <input
            name="imageInput"
            value={formData.imageInput}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full border p-3 rounded-lg"
          />
          <button
            type="button"
            onClick={addImage}
            className="bg-gray-800 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {/* IMAGE PREVIEW */}
        <div className="flex gap-2 flex-wrap">
          {formData.imageUrls.map((img, i) => (
            <div key={i} className="relative">
              <img
                src={img}
                className="w-16 h-16 object-cover rounded"
              />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2"
              >
                x
              </button>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded-lg w-full"
        >
          Save Changes
        </button>

      </form>
    </Modal>
  );
};

export default EditProductModal;