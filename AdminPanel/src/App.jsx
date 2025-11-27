import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./component/sidenavbar";
import Header from "./component/header";
import Login from "./component/login";

// Pages
import Dashboard from "./pages/dashboard";
import ProductList from "./pages/product";
import AddEditProduct from "./pages/product/addeditproduct";
import ViewProduct from "./pages/product/viewProduct";
import OrderList from "./pages/orders";
import OrderDetail from "./pages/orders/viewOrder";
import CustomerList from "./pages/customer";
import CustomerDetail from "./pages/customer/viewCustomer";
import InventoryManagement from "./pages/inventory";
import UserManagement from "./pages/user";
import AddEditUser from "./pages/user/addeditUser";
import BusinessManagement from "./pages/business";
import ReportsAnalytics from "./pages/reports";
import Settings from "./pages/settings";
import BannerListPage from "./pages/banner";
import AddEditBannerPage from "./pages/banner/addeditBanner";
import ViewBannerPage from "./pages/banner/viewBanner";
import OfferListPage from "./pages/offer";
import AddEditOfferPage from "./pages/offer/addeditOffer";
import ViewOfferPage from "./pages/offer/viewOffer";

// Category & Subcategory Pages
import CategoryList from "./pages/category";
import AddEditCategory from "./pages/category/addeditCategory";
import ViewCategory from "./pages/category/viewCategory";
import SubcategoryList from "./pages/subcategory";
import AddEditSubcategory from "./pages/subcategory/addeditSubcategory";
import ViewSubcategory from "./pages/subcategory/viewSubcategory";
import { Toaster } from "react-hot-toast";
import Addeditinventory from "./pages/inventory/addeditInventory";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  // Redirect logic for authentication
  if (!isLoggedIn && location.pathname !== "/login") {
    return <Navigate to="/login" replace />;
  }

  if (isLoggedIn && location.pathname === "/login") {
    return <Navigate to="/dashboard" replace />;
  }

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Header setSidebarOpen={setSidebarOpen} setIsLoggedIn={setIsLoggedIn} />
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Toaster position="top-center" reverseOrder={false} />
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Product Routes */}
            <Route path="/products" element={<ProductList />} />
            <Route path="/addeditProduct" element={<AddEditProduct />} />
            <Route path="/addeditProduct/:id" element={<AddEditProduct />} />
            <Route path="/viewproduct/:id" element={<ViewProduct />} />

            {/* Category Routes */}
            <Route path="/categories" element={<CategoryList />} />
            <Route path="/addeditcategory" element={<AddEditCategory />} />
            <Route path="/addeditcategory/:id" element={<AddEditCategory />} />
            <Route path="/viewcategory/:id" element={<ViewCategory />} />

            {/* Subcategory Routes */}
            <Route path="/subcategories" element={<SubcategoryList />} />
            <Route path="/addeditsubcategory" element={<AddEditSubcategory />} />
            <Route path="/addeditsubcategory/:id" element={<AddEditSubcategory />} />
            <Route path="/viewsubcategory/:id" element={<ViewSubcategory />} />

            {/* Order Routes */}
            <Route path="/orders" element={<OrderList />} />
            <Route path="/vieworder/:orderId" element={<OrderDetail />} />

            {/* Customer Routes */}
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/viewcustomer/:id" element={<CustomerDetail />} />

            {/* Inventory */}
            <Route path="/inventory" element={<InventoryManagement />} />
            <Route path="/addeditinventory" element={<Addeditinventory />} />

            {/* Banner Routes */}
            <Route path="/banners" element={<BannerListPage />} />
            <Route path="/addeditbanner" element={<AddEditBannerPage />} />
            <Route path="/addeditbanner/:id" element={<AddEditBannerPage />} />
            <Route path="/viewbanner/:id" element={<ViewBannerPage />} />

            {/* Offer Routes */}
            <Route path="/offers" element={<OfferListPage />} />
            <Route path="/addeditoffer" element={<AddEditOfferPage />} />
            <Route path="/addeditoffer/:id" element={<AddEditOfferPage />} />
            <Route path="/viewoffer/:id" element={<ViewOfferPage />} />

            {/* User Routes */}
            <Route path="/user" element={<UserManagement />} />
            <Route path="/addedituser" element={<AddEditUser />} />

            {/* Business / Reports / Settings */}
            <Route path="/business" element={<BusinessManagement />} />
            <Route path="/reports" element={<ReportsAnalytics />} />
            <Route path="/settings" element={<Settings />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}