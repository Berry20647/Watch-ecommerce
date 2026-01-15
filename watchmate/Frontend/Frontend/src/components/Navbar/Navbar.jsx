import { useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  FiHeart,
  FiMenu,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

const Navbar = () => {
  const { user, logout, setUser,cartCount, setCartCount } = useContext(UserContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [activeNav, setActiveNav] = useState("home");
   const [searchTerm, setSearchTerm] = useState(""); 

  const profileRef = useRef();
  const [editData, setEditData] = useState({ username: "", email: "" });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
  const path = location.pathname;

  if (path === "/") {
    setActiveNav("home");
  } else if (path === "/dashboard") {
    setActiveNav("dashboard");
  } else if (path === "/product") {
    setActiveNav("product");
  } else if (path === "/about") {
    setActiveNav("about");
  } else if (path === "/contact") {
    setActiveNav("contact");
  } else {
    // Reset activeNav for pages like login, cart, etc.
    setActiveNav("");
  }
}, [location.pathname]);


  // Fetch cart count
  useEffect(() => {
    const fetchCartCount = async () => {
      if (!user) return;
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:3000/api/bookings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        const userCart = data.filter((item) => !item.addressOne);
        setCartCount(userCart.length);
      } catch (err) {
        console.error("Failed to fetch cart count");
      }
    };

    fetchCartCount();
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleEditOpen = () => {
    if (user) {
      setEditData({
        username: user.username || "",
        email: user.email || "",
      });
      setError("");
      setEditModalOpen(true);
    }
  };

  const validateForm = () => {
    if (!editData.username.trim()) {
      setError("Username cannot be empty.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(editData.email)) {
      setError("Invalid email format.");
      return false;
    }
    return true;
  };

  const handleSaveProfile = async () => {
    if (!validateForm()) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/users/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editData),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Failed to update profile.");
        return;
      }

      setUser(data.user);
      setEditModalOpen(false);
      setProfileOpen(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleScroll = (id) => {
    setActiveNav(id);
    if (location.pathname !== "/") {
      navigate("/", { replace: true });
      setTimeout(() => scrollToSection(id), 100);
    } else {
      scrollToSection(id);
    }
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-dark-600 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
      <Link to="/">  <div className="text-4xl font-extrabold text-gradient">
          WatchMate<span className="text-accent">.</span>
        </div></Link>

        <ul className="hidden md:flex space-x-8 text-base font-medium">
          <li
            className={`cursor-pointer transition-all duration-200 ${
              activeNav === "home" 
                ? "text-primary font-semibold" 
                : "text-light-200 hover:text-primary"
            }`}
            onClick={() => {
              setActiveNav("home");
              navigate("/");
            }}
          >
            Home
          </li>

          {user?.role === "admin" && (
            <li
              className={`cursor-pointer transition-all duration-200 ${
                activeNav === "dashboard"
                  ? "text-primary font-semibold"
                  : "text-light-200 hover:text-primary"
              }`}
              onClick={() => {
                setActiveNav("dashboard");
                navigate("/dashboard");
              }}
            >
              Dashboard
            </li>
          )}

          <li
            className={`cursor-pointer transition-all duration-200 ${
              activeNav === "product" 
                ? "text-primary font-semibold" 
                : "text-light-200 hover:text-primary"
            }`}
            onClick={() => {
              setActiveNav("product");
              navigate("/product");
            }}
          >
            Products
          </li>

          <Link to="/about">
            <li
              className={`cursor-pointer transition-all duration-200 ${
                activeNav === "about" 
                  ? "text-primary font-semibold" 
                  : "text-light-200 hover:text-primary"
              }`}
              onClick={() => setActiveNav("about")}
            >
              About
            </li>
          </Link>

          <Link to="/contact">
            <li
              className={`cursor-pointer transition-all duration-200 ${
                activeNav === "contact"
                  ? "text-primary font-semibold"
                  : "text-light-200 hover:text-primary"
              }`}
              onClick={() => setActiveNav("contact")}
            >
              Contact
            </li>
          </Link>
        </ul>

       <div className="hidden md:flex items-center space-x-5 text-xl text-light-200 relative">
          {searchOpen ? (
            <div className="relative flex items-center animate-fade-in">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchTerm.trim()) {
                    navigate(`/product?search=${encodeURIComponent(searchTerm.trim())}`);
                    setSearchOpen(false);
                    setSearchTerm("");
                  }
                }}
                className="input-modern px-4 py-2 text-sm w-48"
                placeholder="Search products..."
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="ml-3 text-light-200 hover:text-accent text-xl transition-colors"
              >
                <FiX />
              </button>
            </div>
          ) : (
            <FiSearch 
              onClick={() => setSearchOpen(true)} 
              className="cursor-pointer hover:text-primary transition-colors duration-200" 
            />
          )}
       {user && (
            <div className="relative cursor-pointer group" onClick={() => navigate("/cart")}>
              <FiShoppingBag className="group-hover:text-primary transition-colors duration-200" />
              <span className="absolute -top-2 -right-2 bg-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            </div>
          )}
        <FiHeart
  className="cursor-pointer hover:text-accent transition-colors duration-200"
  onClick={() => {
    if (!user) {
      toast.error("Please login to see bookmarks");
    } else {
      navigate("/bookmark");
    }
  }}
/>

          <FiUser 
            className="cursor-pointer hover:text-primary transition-colors duration-200" 
            onClick={() => setProfileOpen(!profileOpen)} 
          />
        </div>

        <div className="md:hidden text-3xl text-light-200">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="hover:text-primary transition-colors duration-200"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-6 space-y-4 text-base font-medium bg-white border-t border-dark-600 animate-slide-up">
          <ul className="space-y-3">
            <li
              onClick={() => {
                setActiveNav("home");
                navigate("/");
              }}
              className={`cursor-pointer transition-colors ${
                activeNav === "home" 
                  ? "text-primary font-semibold" 
                  : "text-light-200 hover:text-primary"
              }`}
            >
              Home
            </li>
            {user?.role === "admin" && (
              <li
                onClick={() => {
                  setActiveNav("dashboard");
                  navigate("/dashboard");
                }}
                className={`cursor-pointer transition-colors ${
                  activeNav === "dashboard" 
                    ? "text-primary font-semibold" 
                    : "text-light-200 hover:text-primary"
                }`}
              >
                Dashboard
              </li>
            )}
            <li
              onClick={() => {
                setActiveNav("product");
                navigate("/product");
              }}
              className={`cursor-pointer transition-colors ${
                activeNav === "product" 
                  ? "text-primary font-semibold" 
                  : "text-light-200 hover:text-primary"
              }`}
            >
              Products
            </li>
            <li
              onClick={() => { navigate("/about");}}
              className={`cursor-pointer transition-colors ${
                activeNav === "about" 
                  ? "text-primary font-semibold" 
                  : "text-light-200 hover:text-primary"
              }`}
            >
              About
            </li>
            <li
              onClick={() => { navigate("/contact");}}
              className={`cursor-pointer transition-colors ${
                activeNav === "contact" 
                  ? "text-primary font-semibold" 
                  : "text-light-200 hover:text-primary"
              }`}
            >
              Contact
            </li>
          </ul>
          <div className="flex space-x-6 mt-4 text-xl text-light-200">
            <FiSearch 
              onClick={() => setSearchOpen(true)} 
              className="cursor-pointer hover:text-primary transition-colors" 
            />
            {user && (
              <FiShoppingBag 
                onClick={() => navigate("/cart")} 
                className="cursor-pointer hover:text-primary transition-colors" 
              />
            )}
           <Link to="/bookmark">
             <FiHeart className="cursor-pointer hover:text-accent transition-colors" />
           </Link>
            <FiUser 
              className="cursor-pointer hover:text-primary transition-colors" 
              onClick={() => setProfileOpen(!profileOpen)} 
            />
          </div>
        </div>
      )}

      {profileOpen && (
        <div
          ref={profileRef}
          className="absolute top-[85px] right-4 w-72 bg-white shadow-lg rounded-lg p-6 border border-dark-600 z-50 animate-fade-in"
        >
          {user ? (
            <>
              <p className="text-sm mb-2 truncate text-light-200">
                <span className="font-semibold text-primary">Username:</span> 
                <span className="ml-2">{user.username}</span>
              </p>
              <p className="text-sm mb-5 truncate max-w-[15rem] text-light-200">
                <span className="font-semibold text-primary">Email:</span> 
                <span className="ml-2">{user.email}</span>
              </p>
              <div className="space-y-2.5 text-sm">
                <button
                  onClick={handleEditOpen}
                  className="w-full border border-dark-600 bg-dark-800/50 text-light-200 py-2.5 rounded-lg hover:bg-dark-700 hover:border-primary/50 font-medium transition-all duration-200"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => navigate("/changepass")}
                  className="w-full border border-dark-600 bg-dark-800/50 text-light-200 py-2.5 rounded-lg hover:bg-dark-700 hover:border-primary/50 font-medium transition-all duration-200"
                >
                  Change Password
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full border border-accent/50 bg-accent/10 text-accent py-2.5 rounded-lg hover:bg-accent/20 font-medium transition-all duration-200"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col space-y-3">
              <Link 
                to="/login" 
                className="w-full bg-gold text-white py-2.5 rounded-md hover:bg-gold-dark text-center font-medium transition-all duration-200"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="w-full border border-primary text-primary py-2.5 rounded-lg hover:bg-primary/10 text-center font-medium transition-all duration-200"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}

      {editModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md border border-dark-600 animate-fade-in">
            <h2 className="text-2xl font-semibold mb-6 text-gradient">Edit Profile</h2>
            {error && (
              <p className="text-accent text-sm mb-4 text-center bg-accent/10 border border-accent/30 rounded-lg py-2 px-3">{error}</p>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-light-200">Full Name</label>
                <input
                  type="text"
                  value={editData.username}
                  onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                  className="input-modern w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-light-200">Email</label>
                <input
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                  className="input-modern w-full"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button 
                  onClick={() => setEditModalOpen(false)} 
                  className="px-5 py-2.5 text-sm text-light-200 border border-dark-600 rounded-lg hover:bg-dark-700 transition-all duration-200"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSaveProfile} 
                  className="px-5 py-2.5 text-sm bg-gold text-white rounded-md hover:bg-gold-dark transition-all duration-200"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
