import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./components/AdminDashboard";
import DonorDashboard from "./components/DonorDashboard";
import RecipientDashboard from "./components/RecipientDashboard";
import LogisticsDashboard from "./components/LogisticsDashboard";

function App() {
  return (
    <Router>
  <Navbar />   {/* 👈 This line adds the navbar */}
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/donor" element={<DonorDashboard />} />
    <Route path="/recipient" element={<RecipientDashboard />} />
    <Route path="/logistics" element={<LogisticsDashboard />} />
  </Routes>
</Router>

  );
}

export default App;
