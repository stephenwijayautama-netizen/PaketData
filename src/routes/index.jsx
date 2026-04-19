import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login.jsx";
import Dashboard from "../pages/dashboard.jsx";
import Package from "../pages/package.jsx";
import PackageDetail from "../pages/detailpackage.jsx";
import Checkout from "../pages/checkout.jsx";
import Success from "../pages/succes.jsx";
import Layout from "../components/Layout.jsx";

export default function Router() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/package" element={<Package />} />
          <Route path="/packages/:id" element={<PackageDetail />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/succes" element={<Success />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}