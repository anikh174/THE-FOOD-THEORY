import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, Home, Info, Phone, Utensils, Store, User } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: <Home size={18} /> },
    { path: "/contact", label: "Contact Us", icon: <Phone size={18} /> },
    { path: "/menu", label: "Our Menu", icon: <Utensils size={18} /> },
    { path: "/shop", label: "Our Shop", icon: <Store size={18} /> },
    { path: "/about", label: "About", icon: <Info size={18} /> },
  ];

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-lg shadow-lg z-50 text-white py-3 px-4 flex justify-between items-center">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu size={26} />
          </button>

          <Link to="/" className="text-2xl font-bold tracking-wide">
            THE FOOD THEORY
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 text-lg">
          {navItems?.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-2 transition hover:text-yellow-400 ${
                  location.pathname === item.path ? "text-yellow-400 font-semibold" : ""
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-5">
          <div className="relative">
              <ShoppingCart className="w-6 h-6 text-white cursor-pointer hover:text-yellow-400 transition-colors" />
            </div>
          <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold transition hover:shadow-xl hover:scale-105">
            Sign In
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-black/90 backdrop-blur-xl text-white p-6 z-50 transform transition duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={() => setOpen(false)}>
            <X size={28} />
          </button>
        </div>

        <ul className="flex flex-col gap-5 text-lg">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-2 px-3 rounded-md transition hover:bg-white/20 ${
                  location.pathname === item.path ? "bg-white/30 font-semibold" : ""
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </>
  );
}