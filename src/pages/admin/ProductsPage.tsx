import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import type { Product } from "../../types/product";

import DataTable from "../../components/common/DataTable";
import AddProductModal from "../../components/admin/product/AddProductModal";

const ProductsPage = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  const [isAddOpen, setIsAddOpen] = useState(false);

  // -----------------------------
  // LOAD PRODUCTS
  // -----------------------------
  const loadProducts = async (category?: string) => {
    try {
      setTableLoading(true);

      const url =
        !category || category === "ALL"
          ? "/products"
          : `/products/category/${category}`;

      const res = await api.get(url);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setTableLoading(false);
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const res = await api.get("/products/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // INIT
  // -----------------------------
  useEffect(() => {
    const init = async () => {
      await Promise.all([loadProducts(), loadCategories()]);
    };

    void init();
  }, []);

  // -----------------------------
  // FILTER
  // -----------------------------
  const filtered = useMemo(() => {
    const q = search.toLowerCase();

    return products.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.barcode.toLowerCase().includes(q)
      );
    });
  }, [products, search]);

  // -----------------------------
  // COLUMNS
  // -----------------------------
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Brand", accessor: "brand" },
    { header: "Status", accessor: "status" },
    {
      header: "Branch",
      accessor: "branch",
      render: (row: Product) => row.branch?.branchName || "-",
    },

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
            className="w-10 h-10 rounded object-cover"
          />
        ) : (
          "-"
        ),
    },

    {
      header: "Action",
      accessor: "action",
      render: (row: Product) => (
        <button
          onClick={() => navigate(`/admin/products/${row.id}`)}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Details
        </button>
      ),
    },
  ];

  if (loading) {
    return <div className="p-6">Loading products...</div>;
  }

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>

        <button
          onClick={() => setIsAddOpen(true)}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </button>
      </div>

      {/* FILTERS */}
      <div className="flex gap-4 mb-6">
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            loadProducts(e.target.value);
          }}
          className="border p-3 rounded-lg"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="border p-3 rounded-lg w-80"
        />
      </div>

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={filtered}
        loading={tableLoading}
        itemsPerPage={10}
      />

      {/* ADD MODAL */}
      <AddProductModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={() => loadProducts(selectedCategory)}
      />
    </div>
  );
};

export default ProductsPage;