import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import type { Product } from "../../types/product";

import DataTable from "../../components/common/DataTable";
import AddProductModal from "../../components/branch-manager/product/AddProductModal";

import { useAuth } from "../../context/AuthContext";

const ProductsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // -----------------------------
  // AUTH
  // -----------------------------
  const branchId = user?.branch?.branchId;
  const branchName = user?.branch?.branchName ?? "N/A";

  // -----------------------------
  // STATE
  // -----------------------------
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [search, setSearch] = useState("");

  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  
  // LOAD PRODUCTS
 
  const loadProducts = async () => {
    try {
      setTableLoading(true);

      const res = await api.get("/products");
      setProducts(res.data);

    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setTableLoading(false);
      setInitialLoading(false);
    }
  };

  
  // LOAD CATEGORIES
 
  const loadCategories = async () => {
    try {
      const res = await api.get("/products/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to load categories:", err);
    }
  };

  
  // INIT
  
  useEffect(() => {
    const init = async () => {
      await Promise.all([loadProducts(), loadCategories()]);
    };
    void init();
  }, []);

 
  // FILTERED PRODUCTS
  
  const visibleProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesBranch =
        !branchId || String(product.branch?.branchId) === String(branchId);

      const matchesCategory =
        selectedCategory === "ALL" ||
        product.category === selectedCategory;

      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.barcode.toLowerCase().includes(q);

      return matchesBranch && matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory, branchId]);

  // -----------------------------
  // TABLE COLUMNS
  // -----------------------------
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Brand", accessor: "brand" },
    { header: "Status", accessor: "status" },

    {
      header: "Price",
      accessor: "price",
      render: (row: Product) => `Rs. ${row.price}`,
    },

    { header: "Qty", accessor: "quantity" },
    { header: "Barcode", accessor: "barcode" },

    {
      header: "Image",
      accessor: "image",
      render: (row: Product) =>
        row.imageUrls?.length ? (
          <img
            src={row.imageUrls[0]}
            alt="product"
            className="w-10 h-10 rounded object-cover"
          />
        ) : (
          "-"
        ),
    },

    
    // ACTIONS
    {
      header: "Actions",
      accessor: "actions",
      render: (row: Product) => (
        <div className="flex gap-2">

          <button
            onClick={() =>
              navigate(`/branch-manager/products/${row.id}`)
            }
            className="bg-green-600 text-white px-3 py-1 rounded"
          >
            Details
          </button>

        </div>
      ),
    },
  ];

  
  // LOADING
 
  if (initialLoading) {
    return <div className="p-6">Loading products...</div>;
  }

  
  // UI

  return (
    <div className="p-6">

      <div className="flex justify-between items-start mb-6">

        <div>
          <h1 className="text-3xl font-bold">Products</h1>

          <p className="text-sm text-gray-500 mt-1">
            Branch: <span className="font-medium">{branchName}</span>
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </button>

      </div>

      <div className="flex gap-4 mb-6">

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border p-3 rounded-lg bg-white"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search name or barcode..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-80"
        />

      </div>

     // TABLE
      <DataTable
        columns={columns}
        data={visibleProducts}
        loading={tableLoading}
        itemsPerPage={10}
      />

      // ADD PRODUCT MODAL
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={() => {
          void loadProducts();
        }}
      />

    </div>
  );
};

export default ProductsPage;