import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Package,
  ShoppingBag,
  Users,
  Archive,
  Tag,
  User,
  BarChart3,
  Settings,
  LogOut,
  PieChart,
  Gift,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { logout } from "../redux/slice/authSlice";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleMenu = (path) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const menuItems = [
    { path: "/dashboard", icon: ShoppingCart, label: "Dashboard" },
    {
      path: "/products",
      icon: Package,
      label: "Products",
      subItems: [
        { path: "/products", label: "All Products" },
        { path: "/categories", label: "Categories" },
        { path: "/subcategories", label: "Subcategories" },
      ],
   
      related: [
        "/addeditProduct",
        "/viewproduct",
        "/addeditcategory",
        "/viewcategory",
        "/addeditsubcategory",
        "/viewsubcategory",
        "/addcategory",
        "/addsubcategory",
        "/editcategory",
        "/editsubcategory",
      ],
    },
    {
      path: "/orders",
      icon: ShoppingBag,
      label: "Orders",
      related: ["/vieworder"],
    },
    {
      path: "/customers",
      icon: Users,
      label: "Customers",
      related: ["/viewcustomer"],
    },
    {
      path: "/inventory",
      icon: Archive,
      label: "Inventory",
      related: [],
    },
    {
      path: "/banners",
      icon: Tag,
      label: "Banners",
      related: ["/addeditbanner", "/viewbanner"],
    },
    {
      path: "/offers",
      icon: Gift,
      label: "Offers",
      related: ["/addeditoffer", "/viewoffer"],
    },
    {
      path: "/user",
      icon: User,
      label: "User",
      related: ["/addedituser"],
    },
    {
      path: "/business",
      icon: BarChart3,
      label: "Business",
      related: [],
    },
    {
      path: "/reports",
      icon: PieChart,
      label: "Reports",
      related: [],
    },
    {
      path: "/settings",
      icon: Settings,
      label: "Settings",
      related: [],
    },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };


  const isMenuItemActive = (item) => {
    const current = location.pathname;


    if (current === item.path || current.startsWith(item.path + "/")) return true;


    if (item.subItems?.some((sub) => current === sub.path || current.startsWith(sub.path + "/") || current.startsWith(sub.path))) {
      return true;
    }

    if (item.related?.some((r) => {
      if (!r) return false;
     
      const prefix = r.startsWith("/") ? r : `/${r}`;
      return current === prefix || current.startsWith(prefix + "/") || current.startsWith(prefix);
    })) {
      return true;
    }

    return false;
  };

 
  const isSubItemActive = (subPath) =>
    location.pathname === subPath || location.pathname.startsWith(subPath + "/") || location.pathname.startsWith(subPath);

 
  useEffect(() => {
    const newExpanded = {};
    for (const item of menuItems) {
      newExpanded[item.path] = !!isMenuItemActive(item);
    }
    setExpandedMenus((prev) => ({ ...prev, ...newExpanded }));
  
  }, [location.pathname ]);

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-40 w-64 bg-white shadow-lg border-r border-gray-300 min-h-screen transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 lg:relative lg:top-auto lg:left-auto overflow-y-auto`}
      >
        <div className="hidden lg:block p-6">
          <h1 className="text-3xl font-bold text-purple-800">Sri Shanthi</h1>
        </div>

        <nav className="px-3 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isMenuItemActive(item);
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isExpanded = expandedMenus[item.path];

            return (
              <div key={item.path} className="mb-1">
                {hasSubItems ? (
                  <>
                    {/* Parent Menu Item with Submenu */}
                    <button
                      onClick={() => toggleMenu(item.path)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors ${
                        active ? "bg-[#8b5cf6] text-white" : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>

                    {/* Submenu Items */}
                    {isExpanded && (
                      <div className="ml-4 mt-1 space-y-1">
                        {item.subItems.map((subItem) => {
                          const subActive = isSubItemActive(subItem.path);
                          return (
                            <NavLink
                              key={subItem.path}
                              to={subItem.path}
                              onClick={() => setIsOpen(false)}
                              className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                                subActive ? "bg-purple-100 text-purple-700 font-medium" : "text-gray-600 hover:bg-gray-50"
                              }`}
                            >
                              {subItem.label}
                            </NavLink>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  /* Regular Menu Item without Submenu */
                  <NavLink
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      active ? "bg-[#8b5cf6] text-white" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </NavLink>
                )}
              </div>
            );
          })}
        </nav>

        <div className="relative bottom-0 w-full p-3 border-gray-200 mt-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden"></div>}
    </>
  );
}
