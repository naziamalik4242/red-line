"use client";
import React, { useState } from 'react';

// Types
interface Product {
  id: number;
  name: string;
  price: string;
}

export default function AdminPortal() {
  // States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  // 1. Login Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo validation
    if (email === "admin@congress.com" && password === "12345") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Credentials!");
    }
  };

  // 2. Add Product Logic
  const addProduct = () => {
    if (!newName || !newPrice) return;
    const newProd = { id: Date.now(), name: newName, price: newPrice };
    setProducts([...products, newProd]);
    setNewName('');
    setNewPrice('');
  };

  // 3. Delete Product Logic
  const deleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // --- LOGIN UI ---
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <form onSubmit={handleLogin} className="p-8 bg-white shadow-xl rounded-lg w-96 border-t-4 border-blue-600">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h2>
          <input 
            type="email" placeholder="Email Address" 
            className="w-full p-3 mb-4 border rounded outline-none focus:ring-2 focus:ring-blue-400 text-black"
            onChange={(e) => setEmail(e.target.value)} required
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-3 mb-6 border rounded outline-none focus:ring-2 focus:ring-blue-400 text-black"
            onChange={(e) => setPassword(e.target.value)} required
          />
          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700 transition">
            Login
          </button>
        </form>
      </div>
    );
  }

  // --- ADMIN DASHBOARD UI ---
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Product Management</h1>
          <button onClick={() => setIsLoggedIn(false)} className="text-red-500 font-medium underline">Logout</button>
        </div>

        {/* Add Product Form */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 flex gap-4">
          <input 
            type="text" placeholder="Product Name" value={newName}
            className="flex-1 p-2 border rounded text-black"
            onChange={(e) => setNewName(e.target.value)}
          />
          <input 
            type="number" placeholder="Price" value={newPrice}
            className="w-32 p-2 border rounded text-black"
            onChange={(e) => setNewPrice(e.target.value)}
          />
          <button onClick={addProduct} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Add Product
          </button>
        </div>

        {/* Product List Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={3} className="p-4 text-center text-gray-500">No products added yet.</td></tr>
              ) : (
                products.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50 text-black">
                    <td className="p-4">{product.name}</td>
                    <td className="p-4">${product.price}</td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => deleteProduct(product.id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}