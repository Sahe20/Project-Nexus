import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-green-600 p-4 text-white flex justify-between">
      <Link to="/" className="font-bold">Pekin Market</Link>
      <div>
        <Link to="/add" className="mr-4">Add Product</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
