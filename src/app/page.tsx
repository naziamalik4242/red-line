"use client";
import React, { useState, useEffect } from 'react';

// --- Types & Interfaces ---
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

export default function ChaseValueEnterprise() {
  // --- Navigation & Auth States ---
  const [view, setView] = useState<'home' | 'about' | 'admin' | 'cart'>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  
  // --- Data States ---
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // --- Admin Form States ---
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Apparel');
  const [newImage, setNewImage] = useState<string | null>(null);

  // --- Initial Database Seed ---
  useEffect(() => {
    const database: Product[] = [
      { id: 1, name: "Premium Lawn 3-Piece", price: 3500, category: "Apparel", description: "Breathable summer fabric with digital floral print.", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80" },
      { id: 2, name: "Non-Stick Cookware Set", price: 12500, category: "Kitchen", description: "7-piece granite coating induction set.", image: "https://plus.unsplash.com/premium_photo-1664115442037-56499870500a?auto=format&fit=crop&w=600&q=80" },
      { id: 3, name: "Ceramic Dinner Plate Set", price: 4500, category: "Kitchen", description: "Elegant 24-piece microwave safe set.", image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80" },
      { id: 4, name: "Gold Plated Kundan Set", price: 6500, category: "Jewelry", description: "Traditional bridal heavy jewelry set.", image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80" },
      { id: 5, name: "Silver Oxidized Bangles", price: 1200, category: "Jewelry", description: "Antique ethnic silver finish bangles.", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80" },
      { id: 6, name: "Velvet Matte Lipstick Kit", price: 1800, category: "Beauty", description: "Set of 5 long-lasting waterproof lipsticks.", image: "https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&w=600&q=80" },
      { id: 7, name: "Leather Formal Loafers", price: 5500, category: "Footwear", description: "Pure cow-leather breathable formal shoes.", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80" },
      { id: 8, name: "Bridal High Heels", price: 3800, category: "Footwear", description: "Comfortable cushioned party wear heels.", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80" },
    ];
    setProducts(database);
  }, []);

  // --- Cart Core Functions ---
  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // --- Admin Functions ---
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === 'admin123') setIsLoggedIn(true);
    else alert("Access Denied: Wrong Credentials");
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage || !newName || !newPrice) return alert("Fill all details!");
    const entry: Product = { id: Date.now(), name: newName, price: Number(newPrice), category: newCategory, description: "New Arrival Stock", image: newImage };
    setProducts([entry, ...products]);
    setNewName(''); setNewPrice(''); setNewImage(null);
  };

  // --- Computed Totals ---
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const filteredItems = products.filter(p => (activeCategory === 'All' || p.category === activeCategory) && p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <main className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans selection:bg-[#008080] selection:text-white">
      
      {/* 🚀 STICKY HEADER */}
      <nav className="bg-white border-b sticky top-0 z-100 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="cursor-pointer group" onClick={() => setView('home')}>
            <h1 className="text-3xl font-black tracking-tighter text-[#008080] group-hover:opacity-80 transition">
              CHASE<span className="text-[#e63946]">VALUE</span>
            </h1>
            <div className="flex items-center gap-2">
              <span className="h-1 w-8 bg-[#e63946] rounded-full"></span>
              <p className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">Wholesale Daily</p>
            </div>
          </div>

          <div className="grow max-w-lg relative">
            <input 
              type="text" 
              placeholder="Search items, brands, or categories..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-100 border-transparent rounded-2xl focus:bg-white focus:ring-2 ring-[#008080] outline-none transition-all duration-300"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span className="absolute left-4 top-3.5 text-xl opacity-30">🔍</span>
          </div>
          
          <div className="flex gap-8 items-center text-[11px] font-black uppercase tracking-widest">
            <button onClick={() => setView('home')} className={view === 'home' ? 'text-[#008080]' : 'text-slate-400 hover:text-black'}>Store</button>
            <button onClick={() => setView('about')} className={view === 'about' ? 'text-[#008080]' : 'text-slate-400 hover:text-black'}>About</button>
            <button onClick={() => setView('cart')} className="relative flex items-center gap-2 text-slate-400 hover:text-black">
              Cart <span className="bg-[#e63946] text-white w-5 h-5 flex items-center justify-center rounded-full text-[9px] animate-pulse">{cart.length}</span>
            </button>
            <button onClick={() => setView('admin')} className="bg-[#008080] text-white px-6 py-3 rounded-xl shadow-lg shadow-[#008080]/30 hover:-translate-y-1 transition-all">Staff</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* 🏠 STORE VIEW */}
        {view === 'home' && (
          <div className="space-y-12">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {['All', 'Apparel', 'Kitchen', 'Footwear', 'Jewelry', 'Beauty'].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-2xl font-bold text-xs transition-all border-2 shadow-sm ${activeCategory === cat ? 'bg-black text-white border-black' : 'bg-white text-slate-500 border-transparent hover:border-slate-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {filteredItems.map(p => (
                <div key={p.id} className="bg-white rounded-[2.5rem] p-5 shadow-sm hover:shadow-2xl transition-all duration-500 group border border-slate-100">
                  <div className="aspect-4/5 overflow-hidden rounded-4xl bg-slate-50 mb-6 relative">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" alt={p.name} />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition"></div>
                  </div>
                  <div className="px-2">
                    <span className="text-[10px] font-black text-[#e63946] uppercase tracking-[0.2em]">{p.category}</span>
                    <h4 className="font-bold text-lg mt-1 mb-2 leading-snug line-clamp-2">{p.name}</h4>
                    <div className="flex justify-between items-center mt-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 font-bold uppercase">Our Price</span>
                        <span className="text-xl font-black text-[#008080]">Rs. {p.price.toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(p)}
                        className="bg-black text-white px-5 py-3 rounded-2xl font-black text-xs hover:bg-[#008080] transition transform active:scale-95"
                      >
                        ADD +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 🛍️ CART VIEW (+ Quantity Controls) */}
        {view === 'cart' && (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-4xl font-black tracking-tighter mb-8">SHOPPING BAG</h2>
              {cart.length === 0 ? (
                <div className="bg-white rounded-[3rem] p-20 text-center border-2 border-dashed border-slate-200">
                  <p className="text-slate-300 font-black text-3xl uppercase italic">Your bag is empty</p>
                  <button onClick={() => setView('home')} className="mt-8 text-[#008080] font-bold underline">Go back to store</button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="bg-white p-6 rounded-4xl flex items-center justify-between shadow-sm border border-slate-50">
                    <div className="flex items-center gap-8">
                      <img src={item.image} className="w-24 h-24 rounded-2xl object-cover shadow-lg" alt="" />
                      <div>
                        <h4 className="font-black text-xl">{item.name}</h4>
                        <p className="text-sm text-[#008080] font-bold">Rs. {item.price.toLocaleString()}</p>
                        
                        {/* Quantity UI */}
                        <div className="flex items-center gap-4 mt-4 bg-slate-100 w-fit rounded-xl p-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center font-bold text-slate-500 hover:text-black">－</button>
                          <span className="font-black text-sm w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center font-bold text-slate-500 hover:text-black">＋</button>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end gap-4">
                      <span className="font-black text-2xl">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-400 text-[10px] font-black uppercase tracking-widest hover:text-red-600 transition">Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Order Summary */}
            <div className="h-fit">
              <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 sticky top-32">
                <h3 className="text-2xl font-black mb-8 border-b pb-6">SUMMARY</h3>
                <div className="space-y-4 font-bold text-slate-500 text-sm">
                  <div className="flex justify-between"><span>Items ({cart.length})</span><span>Rs. {cartTotal.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span className="text-green-500">FREE</span></div>
                  <div className="flex justify-between border-t pt-4 text-slate-900 text-xl font-black">
                    <span>GRAND TOTAL</span>
                    <span className="text-[#e63946]">Rs. {cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button className="w-full bg-[#008080] text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] mt-10 hover:shadow-2xl hover:shadow-[#008080]/30 transition transform active:scale-95">
                  Confirm Order
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 🔐 ADMIN PANEL */}
        {view === 'admin' && (
          <div className="max-w-6xl mx-auto space-y-12">
            {!isLoggedIn ? (
              <div className="max-w-md mx-auto bg-white p-12 rounded-[3rem] shadow-2xl border text-center">
                <h2 className="text-3xl font-black mb-8">STAFF LOGIN</h2>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <input 
                    type="password" 
                    placeholder="Master Password (admin123)" 
                    className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-[#008080]" 
                    onChange={(e) => setAdminPass(e.target.value)} 
                  />
                  <button className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest">Authorize</button>
                </form>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-10">
                <div className="bg-white p-8 rounded-[3rem] shadow-sm border h-fit">
                  <h3 className="text-xl font-black mb-8 uppercase text-[#008080]">New Inventory</h3>
                  <form onSubmit={addProduct} className="space-y-4">
                    <input type="text" placeholder="Item Name" className="w-full p-4 bg-slate-50 rounded-xl" value={newName} onChange={e => setNewName(e.target.value)} />
                    <input type="number" placeholder="Wholesale Price" className="w-full p-4 bg-slate-50 rounded-xl" value={newPrice} onChange={e => setNewPrice(e.target.value)} />
                    <select className="w-full p-4 bg-slate-50 rounded-xl" value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                      <option>Apparel</option><option>Kitchen</option><option>Footwear</option><option>Jewelry</option><option>Beauty</option>
                    </select>
                    <div className="border-2 border-dashed p-10 rounded-2xl text-center relative overflow-hidden">
                      <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setNewImage(reader.result as string);
                          reader.readAsDataURL(file);
                        }
                      }} />
                      {newImage ? <img src={newImage} className="w-full h-full object-cover absolute inset-0" alt="" /> : <span className="text-xs font-bold text-slate-400">Click to Upload Photo</span>}
                    </div>
                    <button className="w-full bg-[#008080] text-white py-5 rounded-xl font-black uppercase">Publish Item</button>
                  </form>
                </div>

                <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-sm border">
                  <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-black uppercase">Warehouse Stock</h3>
                    <button onClick={() => setIsLoggedIn(false)} className="bg-slate-100 px-4 py-2 rounded-lg text-xs font-bold">LOGOUT</button>
                  </div>
                  <div className="space-y-4">
                    {products.map(p => (
                      <div key={p.id} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-slate-50 transition">
                        <div className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="font-bold text-sm">{p.name}</p>
                            <p className="text-[10px] font-black text-[#008080] uppercase">{p.category} • Rs. {p.price}</p>
                          </div>
                        </div>
                        <button onClick={() => setProducts(products.filter(x => x.id !== p.id))} className="text-red-400 font-bold hover:scale-110 transition">🗑️</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🏁 FOOTER */}
      <footer className="bg-white border-t py-20 px-10 mt-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 opacity-70">
          <div className="col-span-2">
             <h4 className="text-2xl font-black text-[#008080] mb-4">CHASE VALUE</h4>
             <p className="text-xs leading-loose font-medium max-w-sm">The pioneer of wholesale retail in Pakistan. We ensure that every Pakistani has access to high-quality international trends at local manufacturing costs.</p>
          </div>
          <div className="flex flex-col gap-4 text-[11px] font-bold uppercase tracking-widest">
            <span className="text-black mb-2">Shopping</span>
            <span className="cursor-pointer hover:text-[#e63946]" onClick={() => setView('home')}>Collection</span>
            <span className="cursor-pointer hover:text-[#e63946]">Store Locator</span>
            <span className="cursor-pointer hover:text-[#e63946]">Track Order</span>
          </div>
          <div className="flex flex-col gap-4 text-[11px] font-bold uppercase tracking-widest">
            <span className="text-black mb-2">Support</span>
            <span className="cursor-pointer hover:text-[#e63946]">Privacy Policy</span>
            <span className="cursor-pointer hover:text-[#e63946]">Contact Us</span>
            <span className="cursor-pointer hover:text-[#e63946]">Wholesale Inquiry</span>
          </div>
        </div>
      </footer>

    </main>
  );
}