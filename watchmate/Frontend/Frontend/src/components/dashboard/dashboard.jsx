import React, { useContext, useState } from 'react';
import { FaBars, FaBox, FaCartShopping, FaHouse, FaPhone, FaRing, FaUserPlus } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from "../../context/UserContext";
import Contacts from './Contacts';
import DashboardHome from './dashboardHome';
import Orders from './Orders';
import Products from './Products';
import Story from './Story';
import Users from './users';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isEditPopupOpen, setIsEditPopupOpen] = useState(false);
  const { user, logout, setUser } = useContext(UserContext);
  const navigate = useNavigate();


  const [editForm, setEditForm] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [error, setError] = useState("");

  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaHouse /> },
    { id: 'products', label: 'Products', icon: <FaBox /> },
    { id: 'orders', label: 'Orders', icon: <FaCartShopping /> },
    { id: 'users', label: 'Users', icon: <FaUserPlus /> },
    { id: 'contacts', label: 'Contacts', icon: <FaPhone /> },

  ];

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
    setError(""); 
  };

  const validateForm = () => {
    if (!editForm.username.trim()) {
      setError("Username cannot be empty.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(editForm.email)) {
      setError("Invalid email format.");
      return false;
    }
    if (!/^[0-9]{10,15}$/.test(editForm.phone)) {
      setError("Phone number must be between 10-15 digits.");
      return false;
    }
    return true;
  };


  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/users/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editForm),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to update profile.");
        return;
      }

      setUser(data.user); 
      setIsEditPopupOpen(false);
      setIsDropdownOpen(false);
    } catch (error) {
      setError("Something went wrong. Please try again.");
    }
  };

  // Logout Function
  const handleLogout = () => {
    logout();
    navigate("/login"); 
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard': return <DashboardHome />;
      case 'products': return <Products />;
      case 'orders': return <Orders />;
      case 'users': return <Users />;
      case 'contacts': return <Contacts />;
      case 'story': return <Story />;
      default: return null;
    }
  };

  return (
    <div className="bg-dark-700 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-dark-600 p-4 flex justify-between items-center sticky top-0 z-30 shadow-sm">
        <div className="flex items-center space-x-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-light-200 hover:text-primary transition-colors md:hidden">
            <FaBars size={24} />
          </button>
          <Link to="/">
          <div className="text-2xl font-extrabold text-gradient">
          WatchMate<span className="text-accent">.</span>
        </div>
        </Link>
        </div>

        {/* Profile Section */}
        <div className="relative">
          {user ? (
            <button
              className="flex items-center gap-2 text-light-100 font-semibold glass rounded-full px-5 py-2.5 hover:border-primary/50 transition-all duration-200 border border-dark-600/50"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span>{user.username}</span>
            </button>
          ) : (
            <button className="text-light-200 font-semibold hover:text-primary transition-colors" onClick={() => navigate('/login')}>Login</button>
          )}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg z-50 border border-dark-600 animate-fade-in">
              <ul className="py-2">
                <li className="px-4 py-3 text-light-200 border-b border-dark-600/50">
                  <p className="font-semibold text-light-100">{user?.username}</p>
                  <p className="text-sm text-light-300">{user?.email}</p>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-3 text-light-200 hover:text-primary hover:bg-dark-800/50 transition-all duration-200"
                    onClick={() => { setIsEditPopupOpen(true); setIsDropdownOpen(false); }}>
                    Edit Profile
                  </button>
                </li>
                <li>
                  <button className="block w-full text-left px-4 py-3 text-accent hover:bg-accent/10 transition-all duration-200" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-grow">
        {/* Sidebar */}
        <aside className={`bg-white w-64 p-6 mt-16 fixed top-0 left-0 h-full z-20 transform transition-transform border-r border-dark-600 shadow-sm ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}>
          <ul className="space-y-2">
            {menuItems.map((menu) => (
              <li key={menu.id} onClick={() => setActiveMenu(menu.id)}
                className={`flex items-center space-x-3 cursor-pointer p-3 rounded-md transition-all duration-200 ${
                  activeMenu === menu.id 
                    ? 'bg-gold/10 border border-gold text-gold' 
                    : 'text-light-200 hover:bg-dark-700 hover:text-gold'
                }`}>
                <span className="text-lg">{menu.icon}</span>
                <span className="font-medium">{menu.label}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Content */}
        <main className="flex-grow p-6 ml-0 md:ml-64">{renderContent()}</main>
      </div>

      {/* Edit Profile Popup */}
      {isEditPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 p-4">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border border-dark-600 animate-fade-in">
            <h2 className="text-2xl font-semibold mb-6 text-gradient">Edit Profile</h2>
            {error && <p className="text-accent text-sm text-center mb-4 bg-accent/10 border border-accent/30 rounded-lg py-2 px-3">{error}</p>}
            <input 
              type="text" 
              name="username" 
              value={editForm.username} 
              onChange={handleEditChange} 
              className="input-modern w-full mb-4" 
              placeholder="Username"
            />
            <input 
              type="email" 
              name="email" 
              value={editForm.email} 
              onChange={handleEditChange} 
              className="input-modern w-full mb-6" 
              placeholder="Email"
            />
           
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setIsEditPopupOpen(false)} 
                className="px-5 py-2.5 text-light-200 border border-dark-600 rounded-lg hover:bg-dark-700 transition-all duration-200"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave} 
                className="primary-btn px-6"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;






