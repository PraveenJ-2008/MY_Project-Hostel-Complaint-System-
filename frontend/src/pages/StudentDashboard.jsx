import { useLocation } from "react-router-dom";
function StudentDashboard() {
    const location = useLocation();
    const student = location.state;
  return (
    <div className = "min-h-screen bg green-100 p-6">
        <div className = "bg-white p-8 rounded-xl shadow-lg max-w-lg mx-auto" >
      <h1 className ="text-2xl font-bold mb-4">Student Dashboard</h1>
      <h2 className="text-lg font-semibold mb-4">Welcome,{student?.name}</h2>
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