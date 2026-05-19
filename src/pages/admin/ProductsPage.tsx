import { useEffect, useState } from "react";
import api from "../../api/axios";
import type { Product } from "../../types/product";
//import { Link } from "react-router-dom";
import AddProductModal from "../../components/product/AddProductModal";

const ProductsPage = () => {

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);


  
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

  useEffect(() => {
      const loadProducts = async () => {
        await fetchProducts();
      };

      void loadProducts();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">  Product </h1>

        <button onClick={() => setIsAddModalOpen(true)} className="bg-black text-white px-4 py-2 rounded-lg">
            Add Product
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Quantity</th>
              <th className="p-4 text-left">Barcode</th>
            </tr>

          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b" >
                <td className="p-4"> {product.name} </td>
                <td className="p-4"> {product.category} </td>
                <td className="p-4"> {product.company} </td>
                <td className="p-4"> Rs. {product.price}</td>
                <td className="p-4"> {product.quantity} </td>
                <td className="p-4"> {product.barcode} </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchProducts}
      />
    </div>
  );
};

export default ProductsPage;