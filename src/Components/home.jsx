import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
// import Form from "./form";

// Create axios instance ONCE
const api = axios.create({
    baseURL: "https://github.com/divyanshrai2002/BlogApp-backend",
});
const token = localStorage.getItem("token");
// Add interceptor ONCE
api.interceptors.request.use((config) => {

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
// Extract role from JWT
let username = null;
if (token) {
    try {
        const decoded = jwtDecode(token);
        username = decoded.username;
        console.log(username)
    } catch (e) {
        console.log("Invalid token", e);
    }
}


function Home() {
    const navigate = useNavigate();

    // Protect Home Page
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login"); // redirect to login if no token
        } else {
            // Load protected data
            const loadData = async () => {
                try {
                    const res = await api.get("/");

                    console.log("Protected Data:", res.data);
                } catch (error) {
                    console.log(error.response?.data);
                }
            };
            loadData();
        }
    }, []);

    // Load protected data

    return <div>
        <h1>Welcome to Home page {username}</h1>
    </div>;
}

export default Home;
