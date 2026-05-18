import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const SuperAdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex">

      <div className="w-64 min-h-screen bg-black text-white p-5">
        <h1 className="text-2xl font-bold">
          Super Admin Panel
        </h1>
        <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-lg"> 
          Logout
        </button>
      </div>

      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>

    </div>
  );
};

export default SuperAdminLayout;