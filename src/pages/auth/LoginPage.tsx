import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await api.post(
        "/auth/admin/login",
        {
          email,
          password,
        }
      );

      const { token, role } = response.data;

      login(token, role);

      if (role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (role === "CASHIER") {
        navigate("/cashier/dashboard");
      } else if (role === "BRANCH_MANAGER") {
        navigate("/branch-manager/dashboard");
      } else if (role === "SUPER_ADMIN") {
        navigate("/super-admin/dashboard");
      }

    } catch (error) {
      alert("Login failed");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">

        <h1 className="text-2xl font-bold mb-6 text-center">
          POS Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-3 rounded-lg"
        >
          Login
        </button>

      </div>
    </div>
  );
};

export default LoginPage;