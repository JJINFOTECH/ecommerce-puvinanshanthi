"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  LogOut,
  Info,
  Users,
  ShoppingBag,
  ChevronRight,
} from "lucide-react";
import { SiGoogletranslate } from "react-icons/si";
import { useAuth } from "../context/authContext";
import { getCategories } from "@/redux/action/categoryAction";

export default function Navbar({ onMenuClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const menuRef = useRef(null);
  const megaMenuRef = useRef(null);
  const timeoutRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const { user, logout, isAuthenticated } = useAuth();

  const [currentUser, setCurrentUser] = useState(null);
  const { categories, loading } = useSelector((state) => state.categories);

  // Fetch categories on mount
  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  useEffect(() => {
    if (user) {
      setCurrentUser(user);
    } else {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    }
  }, [user]);

  // Group categories by human category
  const categoriesByHumanCategory = {
    Women: [],
    Men: [],
    Kids: [],
  };

  if (categories && categories.length > 0) {
    categories.forEach((category) => {
      const humanCategoryName = category.humanCategory?.name;
      if (humanCategoryName && categoriesByHumanCategory[humanCategoryName]) {
        categoriesByHumanCategory[humanCategoryName].push(category);
      }
    });
  }

  const links = [
    { name: "Home", href: "/pages/home", hasMenu: false },
    { name: "Women", href: "/pages/women", hasMenu: true, menuKey: "Women" },
    { name: "Men", href: "/pages/men", hasMenu: true, menuKey: "Men" },
    { name: "Kids", href: "/pages/kids", hasMenu: true, menuKey: "Kids" },
    { name: "New Arrivals", href: "/pages/newarrivals", hasMenu: false },
  ];

  const handleCartClick = () => router.push("/pages/cart");

  const handleLogout = () => {
    logout();
    localStorage.removeItem("user");
    setShowProfileMenu(false);
    router.push("/pages/login");
  };

  const handleProfileClick = () => setShowProfileMenu(!showProfileMenu);

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleMouseEnter = (menuKey) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMegaMenu(menuKey);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMegaMenu(null), 200);
  };

  const handleMegaMenuEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleMegaMenuLeave = () => setActiveMegaMenu(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="w-full sticky top-0 left-0 right-0 z-50">
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 text-sm">
        Free Shipping on All Over India
      </div>

      {/* Navbar */}
      <div className="bg-[#f9f5ef] shadow-md relative z-20">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col">
          {/* Top Section: Logo + Icons */}
          <div className="flex items-center justify-between w-full flex-wrap mb-3">
            {/* Left: Logo */}
            <div className="flex flex-col items-start">
              <Link href="/" className="whitespace-nowrap">
                <h1 className="text-3xl font-bold text-purple-700 cursor-pointer">
                  Sri Shanthi
                </h1>
              </Link>
            </div>

            {/* Right: Icons */}
            <div
              className="flex items-center gap-3 sm:gap-5 relative mt-4 sm:mt-0"
              ref={menuRef}
            >
              <div className="hidden sm:flex items-center gap-1 text-sm cursor-pointer">
                <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded flex items-center justify-center">
                  <SiGoogletranslate className="w-4 h-4" />
                </span>
                <span>English</span>
              </div>

              <Heart className="h-5 w-5 sm:h-6 sm:w-6 cursor-pointer hover:text-red-500 transition" />
              <ShoppingCart
                className="h-5 w-5 sm:h-6 sm:w-6 cursor-pointer hover:text-purple-600 transition"
                onClick={handleCartClick}
              />
              <User
                className="h-5 w-5 sm:h-6 sm:w-6 cursor-pointer text-purple-600"
                onClick={handleProfileClick}
              />

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute top-full mt-3 right-0 w-60 bg-white rounded-xl shadow-xl border border-gray-100 z-50">
                  <div className="flex items-center gap-3 p-4 border-b border-gray-200">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {currentUser
                          ? `${currentUser.firstName} ${currentUser.lastName}`
                          : "Guest"}
                      </p>
                      <p className="text-sm text-gray-500 capitalize">
                        {currentUser?.role?.name || "Not logged in"}
                      </p>
                    </div>
                  </div>
                  <ul className="text-gray-700">
                    <li
                      className="flex items-center gap-3 px-5 py-3 hover:bg-purple-50 cursor-pointer text-purple-600 font-medium border-b border-gray-100"
                      onClick={() => {
                        router.push("/pages/yourorder");
                        setShowProfileMenu(false);
                      }}
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Orders
                    </li>
                    <li
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                      onClick={() => {
                        router.push("/pages/getintouch");
                        setShowProfileMenu(false);
                      }}
                    >
                      <Info className="w-5 h-5 text-gray-500" />
                      Help
                    </li>
                    <li
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                      onClick={() => {
                        router.push("/pages/account");
                        setShowProfileMenu(false);
                      }}
                    >
                      <User className="w-5 h-5 text-gray-500" />
                      Account
                    </li>
                    <li
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                      onClick={() => {
                        router.push("/pages/aboutus");
                        setShowProfileMenu(false);
                      }}
                    >
                      <Users className="w-5 h-5 text-gray-500" />
                      About Us
                    </li>
                    <li
                      className="flex items-center gap-3 px-5 py-3 text-red-500 hover:bg-red-50 cursor-pointer rounded-b-xl"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Section: Nav Links */}
          <div className="w-full flex items-center justify-between mt-4">
            {/* Left: Search Bar */}
            <div className="flex items-center bg-gray-300 rounded-full mr-30 px-3 py-2 w-56 sm:w-64 md:w-80">
              <Search className="h-5 w-5 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent outline-none text-sm w-full placeholder-gray-500"
              />
            </div>

            {/* Center: Nav Links */}
            <div className="hidden md:flex gap-8 text-base mr-80 font-medium tracking-wide justify-center flex-1">
              {links.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() =>
                    link.hasMenu && handleMouseEnter(link.menuKey)
                  }
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={link.href}
                    className={`pb-2 transition-colors ${
                      isActiveLink(link.href)
                        ? "text-purple-700 border-b-2 border-purple-700"
                        : "text-gray-700 hover:text-purple-700"
                    }`}
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        {activeMegaMenu && categoriesByHumanCategory[activeMegaMenu]?.length > 0 && (
          <div
            ref={megaMenuRef}
            className="absolute left-0 right-0 top-full bg-white shadow-xl border-t border-gray-100 z-30"
            onMouseEnter={handleMegaMenuEnter}
            onMouseLeave={handleMegaMenuLeave}
          >
            <div className="max-w-7xl mx-auto px-10 py-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-800">
                  {activeMegaMenu}'s Collection
                </h2>
                <Link
                  href={`/pages/${activeMegaMenu.toLowerCase()}`}
                  className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1 group"
                >
                  View All
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {categoriesByHumanCategory[activeMegaMenu].map((category) => (
                  <Link
                    key={category.id}
                    href={`/pages/${activeMegaMenu.toLowerCase()}/${category.name
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="group block"
                  >
                    <div className="space-y-2">
                      <h3 className="font-medium text-gray-700 group-hover:text-purple-600 transition-colors text-sm leading-snug">
                        {category.name}
                      </h3>
                      <p className="text-xs text-gray-500 group-hover:text-purple-500 transition-colors">
                        {category.subcategories?.length || 0} items
                      </p>
                      <div className="h-0.5 bg-purple-600 w-0 group-hover:w-full transition-all duration-300" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isOpen && !onMenuClick && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col p-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-2 px-4 rounded transition-colors ${
                  isActiveLink(link.href)
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}