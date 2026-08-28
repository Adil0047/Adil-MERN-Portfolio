import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PortfolioHome from "./PortfolioHome";

const AdminApp = lazy(() => import("./admin/AdminApp"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/about" element={<PortfolioHome />} />
        <Route path="/projects" element={<PortfolioHome />} />
        <Route path="/contact" element={<PortfolioHome />} />
        <Route
          path="/admin/*"
          element={<Suspense fallback={<div className="admin-loading">Loading admin...</div>}><AdminApp /></Suspense>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
