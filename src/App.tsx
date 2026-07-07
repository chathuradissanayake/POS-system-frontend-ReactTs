import {BrowserRouter, Routes, Route} from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";

import AdminDashboardPage from "./pages/admin/DashboardPage";
import CashierDashboardPage from "./pages/cashier/DashboardPage";
import SuperAdminDashboardPage from "./pages/superAdmin/DashboardPage";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./layouts/AdminLayout";
import CashierLayout from "./layouts/CashierLayout";
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import ProductsPage from "./pages/admin/ProductsPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* PUBLIC */}
        <Route path="/" element={<LoginPage />} />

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
          <Route path="products" element={<ProductsPage />} />  
        </Route>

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
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;