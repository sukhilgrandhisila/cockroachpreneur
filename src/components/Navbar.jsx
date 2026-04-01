import { useContext } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <h1 className="font-bold text-lg">Cockroachpreneur</h1>

      <div className="flex gap-4 items-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}