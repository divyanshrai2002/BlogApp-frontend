import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";  // <-- for redirect
import "../css/login.css";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const navigate = useNavigate(); // initialize navigate

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setError("Please fill all fields");
            return;
        }

        axios
            .post("https://github.com/divyanshrai2002/BlogApp-backend/login", formData)
            .then((res) => {
                console.log(res.data);

                // Show success message
                setSuccess(res.data.message);

                // Save token
                localStorage.setItem("token", res.data.token);

                setError("");

                // Redirect after 1 sec
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            })
            .catch((err) => {
                setSuccess("");
                setError(err.response?.data?.message || "Something went wrong");
            });
    };

    return (
        <div className="login-container">
            <form className="login-box" onSubmit={handleSubmit}>
                <h2>Login</h2>

                {/* Show Success Message */}
                {success && <p className="success">{success}</p>}

                {/* Show Error Message */}
                {error && <p className="error">{error}</p>}

                <div className="input-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                    />
                </div>

                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                    />
                </div>

                <button className="btn" type="submit">
                    Login
                </button>
                <p className="forgotbtn">Forgot Password</p>
            </form>
        </div>
    );
};

export default Login;
