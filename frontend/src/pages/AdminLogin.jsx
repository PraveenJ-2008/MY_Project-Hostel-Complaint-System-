import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();


    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await API.post("/api/students/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            alert("Login Success");

            navigate("/adminDashboard", {
                state: response.data.student
            });
        }
        catch (error) {
            alert(error.response?.data?.message || "Login Failed");
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-2xl font-bold text-center mb-2">Hostel Complaint System</h1>
                <p className="text-gray-500 text-center mb-6">Admin Login</p>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-2">Admin Email</label>
                        <input type="email" placeholder="Enter admin email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-3 rounded-lg"></input>
                    </div>

                    <div>
                        <label className="block mb-2">Admin Password</label>
                        <input type="password" placeholder="Enter admin Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border p-3 rounded-lg"></input>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">Admin Login</button>
                </form>


            </div>

        </div>
    );
}

export default AdminLogin;