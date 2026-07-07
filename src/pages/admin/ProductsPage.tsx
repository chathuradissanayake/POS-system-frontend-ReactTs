import { useEffect, useState, useMemo } from "react";
import api from "../../api/axios";
import type { Product } from "../../types/product";

import AddProductModal from "../../components/admin/product/AddProductModal";
import EditProductModal from "../../components/admin/product/EditProductModal";
import DeleteProductModal from "../../components/admin/product/DeleteProductModal";

import DataTable from "../../components/common/DataTable";

type EditProduct = {
  id: string;
  name: string;
  category: string;
  branchId: string;
  brand: string;
  price: number;
  quantity: number;
  barcode: string;
  imageUrls: string[];
};

type Branch = {
  id: string;
  branchName: string;
};

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  const [initialLoading, setInitialLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<EditProduct | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // -----------------------------
  // Load products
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
      setInitialLoading(false);
    }
  };

  // -----------------------------
  // Load categories
  // -----------------------------
  const loadCategories = async () => {
    try {
      const res = await api.get("/products/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // Load branches
  // -----------------------------
  const loadBranches = async () => {
    try {
      const res = await api.get("/branches");
      setBranches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // Branch map
  // -----------------------------
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const branchMap = useMemo(() => {
    const map: Record<string, string> = {};
    branches.forEach((b) => {
      map[b.id] = b.branchName;
    });
    return map;
  }, [branches]);

  
  const mapToEdit = (product: Product): EditProduct => ({
    id: String(product.id),
    name: product.name,
    category: product.category,
    branchId: product.branch?.branchId ? String(product.branch.branchId) : "",
    brand: product.brand,
    price: product.price,
    quantity: product.quantity,
    barcode: product.barcode,
    imageUrls: product.imageUrls ?? [],
  });

  // -----------------------------
  // Init
  // -----------------------------
  useEffect(() => {
    const init = async () => {
      await Promise.all([
        loadProducts(),
        loadCategories(),
        loadBranches(),
      ]);
    };

    init();
  }, []);

  // -----------------------------
  // Filter
  // -----------------------------
  const filteredProducts = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.barcode.toLowerCase().includes(q)
    );
  });

  // -----------------------------
  // Edit
  // -----------------------------
  const handleEdit = (product: Product) => {
    setSelectedProduct(mapToEdit(product));
    setIsEditModalOpen(true);
  };

  // -----------------------------
  // Columns
  // -----------------------------
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Category", accessor: "category" },
    { header: "Brand", accessor: "brand" },

    {
      header: "Branch",
      accessor: "branch",
      render: (row: Product) => row.branch?.branchName || "-",
    },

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
      header: "Price",
      accessor: "price",
      render: (row: Product) => `Rs. ${row.price}`,
    },

    { header: "Qty", accessor: "quantity" },
    { header: "Barcode", accessor: "barcode" },

    {
      header: "Actions",
      accessor: "actions",
      render: (row: Product) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Edit
          </button>

          <button
            onClick={() => {
              setProductToDelete(row);
              setIsDeleteModalOpen(true);
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  // -----------------------------
  // Loading
  // -----------------------------
  if (initialLoading) {
    return <div className="p-6">Loading products...</div>;
  }

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>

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
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            loadProducts(e.target.value);
          }}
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
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={async () => {
          if (!productToDelete) return;
          await api.delete(`/products/${productToDelete.id}`);
          await loadProducts(selectedCategory);
          setIsDeleteModalOpen(false);
        }}
        productName={productToDelete?.name || ""}
      />
    </div>
  );
};

export default ProductsPage;