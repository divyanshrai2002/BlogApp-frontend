// ...existing code...
import { useState } from "react";
import "../css/Register.css";
import { Navigate } from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        username: "",
        role: "",
        adminId: "",
        email: "",
        password: "",
        otp: ""
    });

    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);
    const [msg, setMsg] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const sendOtp = async () => {
        if (!formData.email) {
            setMsg("Please enter an email before sending OTP");
            return;
        }

        try {
            const res = await fetch(
                "https://blogapp-backend-production-859b.up.railway.app/send-otp",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: formData.email })
                }
            );
            const data = await res.json();
            setMsg(data.message || (res.ok ? "OTP sent" : "Failed to send OTP"));

            if (res.ok && data.success) setOtpSent(true);
        } catch (error) {
            setMsg("Server error while sending OTP");
            console.log(error);
        }
    };

    const verifyOtp = async () => {
        if (!formData.email || !formData.otp) {
            setMsg("Email and OTP are required");
            return;
        }

        try {
            const res = await fetch(
                "https://blogapp-backend-production-859b.up.railway.app/verify-otp",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: formData.email, otp: formData.otp })
                }
            );

            const data = await res.json();
            setMsg(data.message || (res.ok ? "OTP verified" : "Invalid OTP"));

            if (res.ok && data.success) setOtpVerified(true);
        } catch (error) {
            setMsg("OTP verification failed");
            console.log(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!otpVerified) {
            setMsg("Please verify your email first!");
            return;
        }

        try {
            const res = await fetch(
                "https://blogapp-backend-production-859b.up.railway.app/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                }
            );

            const data = await res.json();
            setMsg(data.message || "Registration response received");

            setFormData({
                username: "",
                role: "",
                adminId: "",
                email: "",
                password: "",
                otp: ""
            });
        } catch (error) {
            setMsg("Registration failed");
            console.log(error);
        }
    };

    return (
        <div className="register-container">
            <form className="register-box" onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                <p>{msg}</p>

                <input
                    type="text"
                    name="username"
                    placeholder="Enter Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                {/* ------------------ ROLE SELECTION ------------------ */}
                <div className="role-section">
                    <label>
                        <input
                            type="radio"
                            name="role"
                            value="Customer"
                            checked={formData.role === "Customer"}
                            onChange={handleChange}
                            required
                        />
                        Customer
                    </label>

                    <label style={{ marginLeft: "20px" }}>
                        <input
                            type="radio"
                            name="role"
                            value="Admin"
                            checked={formData.role === "Admin"}
                            onChange={handleChange}
                            required
                        />
                        Admin
                    </label>
                </div>

                {/* SHOW ADMIN ID ONLY IF ROLE = ADMIN */}
                {formData.role === "Admin" && (
                    <input
                        type="text"
                        name="adminId"
                        placeholder="Enter Admin ID"
                        value={formData.adminId}
                        onChange={handleChange}
                        required
                    />
                )}

                {/* ------------------ EMAIL + OTP ------------------ */}
                <div className="email-section">
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <button type="button" onClick={sendOtp}>
                        Send OTP
                    </button>
                </div>

                {otpSent && (
                    <div className="otp-section">
                        <input
                            type="text"
                            name="otp"
                            placeholder="Enter OTP"
                            value={formData.otp}
                            onChange={handleChange}
                        />

                        <button
                            type="button"
                            onClick={verifyOtp}
                            disabled={!formData.otp}
                        >
                            Verify OTP
                        </button>
                    </div>
                )}

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
