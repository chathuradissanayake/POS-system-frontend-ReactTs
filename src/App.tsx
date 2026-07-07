import {BrowserRouter, Routes, Route} from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";

import CashierDashboardPage from "./pages/cashier/DashboardPage";
import BranchDashboardPage from "./pages/branch-manager/DashboardPage";
import AdminDashboardPage from "./pages/admin/DashboardPage";
import SuperAdminDashboardPage from "./pages/superAdmin/DashboardPage";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./layouts/AdminLayout";
import CashierLayout from "./layouts/CashierLayout";

import SuperAdminLayout from "./layouts/SuperAdminLayout";
import AdminProductsPage from "./pages/admin/ProductsPage";

import BranchManagerLayout from "./layouts/BranchManagerLayout";
import BranchManagerProductsPage from "./pages/branch-manager/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<LoginPage />} />
        


        {/* CASHIER */}
        <Route
          path="/cashier"
          element={
            <ProtectedRoute allowedRoles={["CASHIER"]} >
              <CashierLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<CashierDashboardPage />} />
          <Route path="products/:id" element={<ProductDetailsPage/>} />
        </Route>

        {/* BRANCH MANAGER */}
        <Route
          path="/branch-manager"
          element={
            <ProtectedRoute allowedRoles={["BRANCH_MANAGER"]} >
              <BranchManagerLayout/>
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<BranchDashboardPage/>} />
          <Route path="products" element={<BranchManagerProductsPage/>} />
          <Route path="products/:id" element={<ProductDetailsPage/>} />
          
        </Route>

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="products" element={<AdminProductsPage />} /> 
          <Route path="products/:id" element={<ProductDetailsPage/>} />
          
        </Route>

        {/* SUPER ADMIN */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute
              allowedRoles={["SUPER_ADMIN"]}
            >
              <SuperAdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<SuperAdminDashboardPage />} />
          <Route path="products/:id" element={<ProductDetailsPage/>} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;