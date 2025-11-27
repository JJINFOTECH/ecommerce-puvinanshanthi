import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/slice/authSlice";
import customerReducer from "../redux/slice/customerSlice";
import orderReducer from "../redux/slice/orderSlice";
import userReducer from "../redux/slice/userSlice";
import roleReducer from "../redux/slice/roleSlice";
import productReducer from "../redux/slice/productSlice";
import bannerReducer from "../redux/slice/bannerSlice";
import categoryReducer from "../redux/slice/categorySlice";
import offerReducer from "../redux/slice/offerSlice";
import subcategoryReducer from "../redux/slice/subcategorySlice";
import brandReducer from "../redux/slice/brandSlice";
import colorReducer from "../redux/slice/colorSlice";
import sizeReducer from "../redux/slice/sizeSlice";
import stockReducer from "../redux/slice/stockSlice";
import humanCategoryReducer from "../redux/slice/humancategorySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    customers: customerReducer,
    orders: orderReducer,
    users: userReducer,
    roles: roleReducer,
    products: productReducer,
    banners: bannerReducer,
    categories: categoryReducer,
    subcategories: subcategoryReducer,
    offers: offerReducer,
    brands: brandReducer,
    colors: colorReducer,
    sizes: sizeReducer,
    stocks: stockReducer,
    humanCategories: humanCategoryReducer,
  },
});