import { useEffect, useState } from "react";
import API from "../api";

function StudentDashboard() {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please login again");
          return;
        }

        const response = await API.get("/api/students/getStudentById", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setStudent(response.data.data);
      } catch (error) {
        alert(
          error.response?.data?.message ||
            "Failed to fetch student details"
        );
      }
    };

    fetchStudent();
  }, []);

  return (
    <div className="min-h-screen bg-green-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          Student Dashboard
        </h1>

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