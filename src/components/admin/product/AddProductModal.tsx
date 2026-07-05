import { useEffect, useState } from "react";
import api from "../../../api/axios";
import Modal from "../../common/Modal";

interface Branch {
  id: string;
  branchName: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddProductModal = ({ isOpen, onClose, onSuccess }: Props) => {
  const [branches, setBranches] = useState<Branch[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    quantity: "",
    barcode: "",
    branchId: "",
    imageUrls: [] as string[],
    imageInput: "", // temp input for image URL
  });

  // -------------------------
  // Load branches
  // -------------------------
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await api.get("/branches");
        setBranches(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (isOpen) {
      void fetchBranches();
    }
  }, [isOpen]);

  // -------------------------
  // Input change
  // -------------------------
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // -------------------------
  // Add image URL
  // -------------------------
  const addImageUrl = () => {
    if (!formData.imageInput.trim()) return;

    setFormData({
      ...formData,
      imageUrls: [...formData.imageUrls, formData.imageInput],
      imageInput: "",
    });
  };

  const removeImage = (index: number) => {
    setFormData({
      ...formData,
      imageUrls: formData.imageUrls.filter((_, i) => i !== index),
    });
  };

  // -------------------------
  // Submit
  // -------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/products", {
        name: formData.name,
        category: formData.category,
        brand: formData.brand,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        barcode: formData.barcode,
        branchId: formData.branchId,
        imageUrls: formData.imageUrls,
      });

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Product">
      <form onSubmit={handleSubmit} className="space-y-4">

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
          name="brand"
          placeholder="Brand"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        {/* BRANCH SELECT */}
        <select
          name="branchId"
          value={formData.branchId}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg bg-white"
        >
          <option value="">Select Branch</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.branchName}
            </option>
          ))}
        </select>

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

        {/* IMAGE INPUT */}
        <div className="flex gap-2">
          <input
            type="text"
            name="imageInput"
            value={formData.imageInput}
            placeholder="Image URL"
            className="w-full border p-3 rounded-lg"
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={addImageUrl}
            className="bg-gray-800 text-white px-4 rounded-lg"
          >
            Add
          </button>
        </div>

        {/* IMAGE PREVIEW */}
        <div className="flex flex-wrap gap-2">
          {formData.imageUrls.map((url, idx) => (
            <div key={idx} className="relative">
              <img
                src={url}
                className="w-16 h-16 object-cover rounded"
              />
              <button
                type="button"
                onClick={() => removeImage(idx)}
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
          Save Product
        </button>

      </form>
    </Modal>
  );
};

export default AddProductModal;