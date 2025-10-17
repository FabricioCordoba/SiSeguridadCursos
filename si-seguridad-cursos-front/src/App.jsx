import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Course from "./pages/Course";
import CertificateSearch from "./pages/CertificateSearch";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/curso/:id" element={<Course />} />
        <Route path="/buscar" element={<CertificateSearch />} />
      </Routes>
      <Footer />
    </div>
  );
}
