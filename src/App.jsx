import { NavLink, Routes, Route, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Login from "./Components/login";
import Register from "./Components/Register";
import Home from "./Components/home";
import Form from "./Components/form";
import Product from "./Components/Product";
import "./App.css";

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Extract role from JWT
  let role = null;
  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
      // console.log(role)

    } catch (e) {
      console.log("Invalid token", e);
    }
  }

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleAddProduct = () => navigate("/addproduct");
  // const handleProduct = () => navigate("/");

  return (
    <>
      <nav className="navbar">
        <h4 className={`title ${token ? "titlelogin" : "titleauth"}`} >
          BlogApp
        </h4>

        {!token && (
          <>
            <NavLink to="/login">
              <button className="loginbtn">Login</button>
            </NavLink>
            <NavLink to="/register">
              <button className="registerbtn">Register</button>
            </NavLink>
          </>
        )}

        {token && (
          <>

            {/* <button className="productbtn" onClick={handleProduct}>
              Products
            </button> */}



            {role === "Admin" && (
              <button className="addProduct" onClick={handleAddProduct}>
                Add Product
              </button>
            )}

            <button className="logoutbtn" onClick={handleLogOut}>
              Logout
            </button>
          </>
        )}
      </nav>

      <Routes>
        {token && (<Route path="/" element={<Product />} />)}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {role === "Admin" && <Route path="/addproduct" element={<Form />} />}

        {/* Both Admin + Customer can access Products */}
        {/* <Route path="/" element={<Product />} /> */}
      </Routes>
    </>
  );
}

export default App;
