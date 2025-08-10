import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";

export default function App(){
  return (
    <Router>
      <Header />
      <main className="container py-6">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/product/:id" element={<ProductDetail/>} />
          <Route path="/add" element={<AddProduct/>} />
        </Routes>
      </main>

      {/* Floating CTA for quick add (for vendors) */}
      <a href="/add" aria-label="Add product" className="fab" title="Add Product">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 5v14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M5 12h14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </a>

      <footer className="text-center py-6 text-sm text-slate-500">
        Pekin Market — local businesses, one tap to connect
      </footer>
    </Router>
  )
}
