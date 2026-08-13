import { Routes, Route, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProductList from "./pages/ProductList.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav>
        <Link to="/" className="brand">
          <span className="brand-orbit"></span>
          ShopSphere
        </Link>
        {user ? (
          <>
            <span>Hi, {user.fullName}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
