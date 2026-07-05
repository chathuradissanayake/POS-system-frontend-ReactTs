import { useEffect, useState } from "react";
import api from "../../api/axios";
import type { Product } from "../../types/product";
import AddProductModal from "../../components/admin/product/AddProductModal";
import DataTable from "../../components/common/DataTable";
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
  imageUrls: string[];
};

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<EditProduct | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // ---------------------------
  // API: Load Products
  // ---------------------------
  const loadProducts = async (category?: string) => {
    try {
      setTableLoading(true);

      const url =
        !category || category === "ALL"
          ? "/products"
          : `/products/category/${category}`;

      const response = await api.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setTableLoading(false);
      setInitialLoading(false);
    }
  };

  // ---------------------------
  // API: Load Categories
  // ---------------------------
  const fetchCategories = async () => {
    try {
      const response = await api.get("/products/categories");
      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // ---------------------------
  // Edit Mapping
  // ---------------------------
  const mapProductToEdit = (product: Product): EditProduct => ({
    id: String(product.id),
    name: product.name,
    category: product.category,
    brand: product.brand,
    price: product.price,
    quantity: product.quantity,
    barcode: product.barcode,
    imageUrls: product.imageUrls ?? [],
  });

  // ---------------------------
  // Handlers
  // ---------------------------
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    loadProducts(category);
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(mapProductToEdit(product));
    setIsEditModalOpen(true);
  };

  const handleDelete = async () => {
    if (productToDelete) {
      try {
        await api.delete(`/products/${productToDelete.id}`);
        loadProducts(selectedCategory);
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

  // ---------------------------
  // Effects
  // ---------------------------
  useEffect(() => {
    const init = async () => {
      await Promise.all([loadProducts(), fetchCategories()]);
    };

    void init();
  }, []);

  // ---------------------------
  // Search Filter (Frontend)
  // ---------------------------
  const filteredProducts = products.filter((product) => {
    const searchValue = search.toLowerCase();

    return (
      product.name.toLowerCase().includes(searchValue) ||
      product.barcode.toLowerCase().includes(searchValue)
    );
  });

  // ---------------------------
  // Table Columns
  // ---------------------------
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Brand", accessor: "brand" },
    { header: "Price", accessor: "price", render: (row: Product) => `Rs. ${row.price}` },
    { header: "Quantity", accessor: "quantity" },
    { header: "Barcode", accessor: "barcode" },

    {
      header: "Actions",
      accessor: "actions",
      render: (row: Product) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => openDeleteModal(row)}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  // ---------------------------
  // Loading UI
  // ---------------------------
  if (initialLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {/* HEADER */}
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

        <input
          type="text"
          placeholder="Search by name or barcode..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-80"
        />
      </div>

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={filteredProducts}
        loading={tableLoading}
        itemsPerPage={10}
      />

      {/* MODALS */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={() => loadProducts(selectedCategory)}
      />

      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={() => loadProducts(selectedCategory)}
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