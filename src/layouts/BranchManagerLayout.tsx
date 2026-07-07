import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaBox, FaChartBar, FaUsers, FaSignOutAlt } from "react-icons/fa";

const BranchManagerLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 p-3 rounded-lg transition ${
      isActive ? "bg-white text-black" : "hover:bg-gray-800"
    }`;

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-black text-white p-5">

        <h1 className="text-2xl font-bold mb-2">
          Branch Manager
        </h1>

        <p className="text-sm text-gray-400 mb-8">
          {user?.email}
        </p>

        <nav className="space-y-3">

          <NavLink to="/branch-manager/dashboard" className={navClass}>
            <FaChartBar /> Dashboard
          </NavLink>

          <NavLink to="/branch-manager/products" className={navClass}>
            <FaBox /> Products
          </NavLink>

          <NavLink to="/branch-manager/cashiers" className={navClass}>
            <FaUsers /> Cashiers
          </NavLink>

        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 mt-10 bg-red-500 px-4 py-2 rounded-lg w-full justify-center"
        >
          <FaSignOutAlt /> Logout
        </button>

      </div>

      {/* PAGE CONTENT */}
      <div className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </div>

    </div>
  );
};

export default BranchManagerLayout;