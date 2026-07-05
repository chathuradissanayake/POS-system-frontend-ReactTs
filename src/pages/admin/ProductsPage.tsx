import { useEffect, useState } from "react";
import api from "../../api/axios";
import type { Product } from "../../types/product";
import AddProductModal from "../../components/admin/product/AddProductModal";
import DataTable from "../../components/common/DataTable"; // Import DataTable
import EditProductModal from "../../components/admin/product/EditProductModal";
import DeleteProductModal from "../../components/admin/product/DeleteProductModal";

type EditProduct = {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  quantity: number;
  barcode: string;
};

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<EditProduct | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get("/products/categories");
      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCategoryChange = async (category: string) => {
    setSelectedCategory(category);
    try {
      setLoading(true);
      if (category === "ALL") {
        const response = await api.get("/products");
        setProducts(response.data);
      } else {
        const response = await api.get(`/products/category/${category}`);
        setProducts(response.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct({
      ...product,
      id: String(product.id),
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = async () => {
    if (productToDelete) {
      try {
        await api.delete(`/products/${productToDelete.id}`);
        fetchProducts();
        setIsDeleteModalOpen(false);
      } catch (error) {
        console.error(error);
        alert("Failed to delete product");
      }
    }
  };

  const openDeleteModal = (product: Product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setProductToDelete(null);
    setIsDeleteModalOpen(false);
  };

  useEffect(() => {
    const loadProducts = async () => {
      await fetchProducts();
      await fetchCategories();
    };

    void loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchValue = search.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchValue) ||
      product.barcode.toLowerCase().includes(searchValue)
    );
  });

  // Define columns for DataTable
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Brand", accessor: "brand" },
    { header: "Price", accessor: "price", render: (row: Product) => `Rs. ${row.price}` },
    { header: "Quantity", accessor: "quantity" },
    { header: "Barcode", accessor: "barcode" },
    {
      header: "Actions",
      accessor: "edit",
      render: (row: Product) => (
        <button
          onClick={() => handleEdit(row)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>
      ),
    },
    {
      header: "Actions",
      accessor: "delete",
      render: (row: Product) => (
        <button
          onClick={() => openDeleteModal(row)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>
      ),
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Product</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex gap-4 mb-6">
        <select
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="border p-3 rounded-lg bg-white"
        >
          <option value="ALL">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search by name or barcode..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-80"
        />
      </div>

      {/* DATA TABLE */}
      <DataTable
        columns={columns}
        data={filteredProducts}
        loading={loading}
        itemsPerPage={10} // Optional: Adjust items per page
      />

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchProducts}
      />

      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={fetchProducts}
        product={selectedProduct}
      />

      <DeleteProductModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDelete}
        productName={productToDelete?.name || ""}
      />
    </div>
  );
};

export default ProductsPage;