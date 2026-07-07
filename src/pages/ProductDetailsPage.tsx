import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import api from "../api/axios";
import type { Product, ProductStatus } from "../types/product";

import EditProductModal from "../components/admin/product/EditProductModal";
import DeleteProductModal from "../components/admin/product/DeleteProductModal";


const ProductDetailsPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();


  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);


  // MODALS
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);


  // LOAD PRODUCT

  const fetchProduct = useCallback(async () => {

    try {
      setLoading(true);
      const res = await api.get(`/products/${id}`);
      setProduct(res.data);
    } catch(err){

      console.error(
        "Failed to load product:",
        err
      );
    } finally {
      setLoading(false);
    }
  }, [id]);



  useEffect(()=>{

    if(id){
      queueMicrotask(() => {
        void fetchProduct();
      });
    }
  }, [id, fetchProduct]);


 
  // CHANGE STATUS

  const updateStatus = async (
    status: ProductStatus
  ) => {

    try {
      await api.patch(
        `/products/${id}/status`,
        {
          status
        }
      );
      await fetchProduct();

    } catch(err){

      console.error(
        "Status update failed:",
        err
      );

      alert(
        "Failed to update product status"
      );

    }

  };


  // DELETE

  const handleDelete = async()=>{

    try{
      await api.delete(`/products/${id}`);
      navigate(-1);

    }catch(err){
      console.error("Delete failed:", err);
    }

  };


  if(loading){

    return (
      <div className="p-6">
        Loading product...
      </div>
    );

  }


  if(!product){

    return (
      <div className="p-6">
        Product not found
      </div>
    );

  }

  return (

    <div className="p-2">

      //Back button

      <button
        onClick={()=>navigate(-1)}
        className="text-blue-600 text-sm mb-4"
      >
        ← Back
      </button>




      <div className="bg-white rounded-xl shadow p-6 space-y-4">

        // IMAGE
        {
          product.imageUrls?.length > 0 && (
            <img
              src={product.imageUrls[0]}
              alt={product.name}
              className="w-40 h-40 object-cover rounded"
            />
          )
        }

        // NAME

        <h1 className="text-2xl font-bold">
          {product.name}
        </h1>

        <p>
          <strong>Category: </strong>{" "} {product.category}
        </p>

        <p>
          <strong> Brand: </strong>{" "} {product.brand}
        </p>

        <p>
          <strong>Price:</strong>{" "}Rs. {product.price}
        </p>

        <p>
          <strong>Quantity:</strong>{" "} {product.quantity}
        </p>

        <p>
          <strong> Barcode:</strong>{" "} {product.barcode}
        </p>


        // STATUS

        <div className="pt-4 border-t">
          <label className="font-semibold">
            Product Status
          </label>

          <select
            value={product.status}
            onChange={(e)=>
              updateStatus(
                e.target.value as ProductStatus
              )
            }
            className="block mt-2 border rounded-lg p-3 w-64 bg-white" >

            <option value="ACTIVE">
              Active
            </option>

            <option value="INACTIVE">
              Inactive
            </option>

            <option value="OUT_OF_STOCK">
              Out of Stock
            </option>

            <option value="ARCHIVED">
              Archived
            </option>

          </select>

        </div>


        // BRANCH & COMPANY

        <div className="pt-4 border-t">
          
          <p className="text-gray-600">
            <strong>Branch: </strong>{" "}
            {
              product.branch?.branchName ?? "N/A"
            }
          </p>

          <p className="text-gray-600">
            <strong>Company: </strong>{" "}
            {
              product.company?.companyName ?? "N/A"
            }
          </p>

        </div>


        // CREATED BY

        <div className="pt-4 border-t text-sm text-gray-500">
          
          Created by: {" "}
          {
            product.createdBy?.name ?? "System"
          }

        </div>

        // UPDATED BY
        
        <div className="flex gap-3 pt-4">

          <button
            onClick={()=>setIsEditOpen(true)}
            className="bg-yellow-500 text-white px-4 py-2 rounded" >
              Edit
          </button>

          <button
            onClick={()=>setIsDeleteOpen(true)}
            className="bg-red-600 text-white px-4 py-2 rounded" >
              Delete
          </button>

        </div>
      </div>
      

      //EDIT MODAL

      <EditProductModal
        isOpen={isEditOpen}
        onClose={()=>
          setIsEditOpen(false)
        }
        product={{
          ...product,
          id: String(product.id)
        }}
        onSuccess={()=>{
          setIsEditOpen(false);
          fetchProduct();
        }}

      />

      //DELETE MODAL

      <DeleteProductModal
        isOpen={isDeleteOpen}
        onClose={()=>
          setIsDeleteOpen(false)
        }
        productName={product.name}
        onConfirm={async()=>{
          await handleDelete();
        }}

      />

    </div>

  );

};

export default ProductDetailsPage;