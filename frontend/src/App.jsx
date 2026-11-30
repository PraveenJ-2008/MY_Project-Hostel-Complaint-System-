
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import StudentDashboard from './pages/StudentDashboard';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentLogin />} />
        <Route path="/studentlogin" element={<StudentLogin />} />
        <Route path="/register" element={<StudentRegister />} />
        <Route path="/studentDashboard" element={<StudentDashboard/>} />
        <Route path="/adminlogin" element={<AdminLogin/>}/>
        <Route path="/adminDashboard" element={<AdminDashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
