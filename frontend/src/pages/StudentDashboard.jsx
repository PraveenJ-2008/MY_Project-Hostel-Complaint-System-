
import { useEffect, useState } from "react";
import API from "../api";

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login again");
          return;
        }

        const response = await API.get("/getStudentById", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setStudent(response.data.data);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch student details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, []);

  if (loading) {
    return <h2 className="text-center p-6">Loading Profile...</h2>;
  }

  if (error) {
    return <h2 className="text-center p-6 text-red-600">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-green-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>

        <h2 className="text-lg font-semibold mb-4">
          Welcome, {student?.name}
        </h2>

        <p>Register Number: {student?.registerNumber}</p>
        <p>Email: {student?.email}</p>
        <p>Phone: {student?.phone}</p>
        <p>Hostel Block: {student?.hostelBlock}</p>
        <p>Room Number: {student?.roomNumber}</p>
      </div>
    </div>
  );
}

export default StudentDashboard;
