import { useState, useEffect } from "react";
import API from "../api";

function AdminDashboard() {

  const [students, setStudents] = useState([]);

  useEffect(() => {

    const getStudents = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await API.get("/api/students/getStudents", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.success === true) {
          setStudents(response.data.data);
        } else {
          console.log(response.data.message)
        }

      } catch (error) {
        console.log(error.response.data);
      }
    };

    getStudents();

  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-6"> Admin Dashboard</h1>

      <h2 className="text-xl font-semibold mb-4">Registered Students</h2>

      <div className="bg-green-100 rounded-lg shadow-md p-6">

        {students.length === 0 ? (<p>No Students Registered</p>) : (

          students.map((student) => (

            <div key={student._id} className="border-b py-4">
              <p><b>Name:</b> {student.name}</p>
              <p><b>Register Number:</b> {student.registerNumber}</p>
              <p><b>Email:</b> {student.email}</p>
              <p><b>Phone:</b> {student.phone}</p>
              <p><b>Hostel Block:</b> {student.hostelBlock}</p>
              <p><b>Room Number:</b> {student.roomNumber}</p>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default AdminDashboard;
