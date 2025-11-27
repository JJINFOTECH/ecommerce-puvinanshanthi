import { useState, useEffect } from "react";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";
import { MdGTranslate } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slice/authSlice";

export default function Header({ setSidebarOpen, setIsLoggedIn }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({ firstName: "", role: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

 
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedRole = localStorage.getItem("role");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserInfo({
        firstName: user.firstName || "User",
        role: storedRole || "User",
      });
    }
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setIsLoggedIn(false);
    navigate("/login");
  };

  const handleSettings = () => {
    setDropdownOpen(false);
    navigate("/settings");
  };

  // const handleProfile = () => {
  //   setDropdownOpen(false);
  //   navigate("/profile");
  // };

  return (
    <header className="bg-white shadow-lg border-b border-gray-300 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between w-full">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Sidebar Toggle */}
          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="lg:hidden text-gray-700 focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Search Bar */}
          <div className="relative w-[200px] sm:w-[250px] md:w-[300px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-800 w-5 h-5" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 bg-gray-100 pr-4 py-2 border border-gray-300 rounded-3xl focus:ring-2 focus:ring-[#8b5cf6]"
            />
          </div>
        </div>

        {/*  Right Section  */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative">
            <Bell className="w-6 h-6 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              2
            </span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-1">
            <MdGTranslate className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-600 hidden sm:block">English</span>
          </div>

          {/* User Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 bg-white rounded-md px-2 py-1 hover:shadow-md"
            >
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userInfo.firstName}`}
                alt="avatar"
                className="w-8 h-8 rounded-full"
              />
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium">{userInfo.firstName}</p>
                <p className="text-xs text-gray-500">{userInfo.role}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600 hidden sm:block" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-md z-50">
                {/* <button
                  onClick={handleProfile}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </button> */}
                <button
                  onClick={handleSettings}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
