"use client";
import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "../redux/slicer/authSlice";
import customerReducer from "../redux/slicer/customerSlice";
import orderReducer from "../redux/slicer/orderSlice";
import userReducer from "../redux/slicer/userSlice";
import roleReducer from "../redux/slicer/roleSlice";
import productReducer from "../redux/slicer/productSlice";
import bannerReducer from "../redux/slicer/bannerSlice";
import categoryReducer from "../redux/slicer/categorySlice";
import subcategoryReducer from "../redux/slicer/subcategorySlice";
import offerReducer from "../redux/slicer/offerSlice";
import brandReducer from "../redux/slicer/brandSlice";
import colorReducer from "../redux/slicer/colorSlice";
import sizeReducer from "../redux/slicer/sizeSlice";
import stockReducer from "../redux/slicer/stockSlice";
import cartReducer from "../redux/slicer/cartSlice";
import reviewReducer from "../redux/slicer/reviewSlice";
import addressReducer from "../redux/slicer/addressSlice";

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
    cart: cartReducer,
    reviews: reviewReducer,
    address: addressReducer,
  },
});
