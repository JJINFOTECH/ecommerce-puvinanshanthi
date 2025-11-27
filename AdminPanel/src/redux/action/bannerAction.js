import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};


export const addBanner = createAsyncThunk(
  "banners/addBanner",
  async (bannerData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/banners`, bannerData, {
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to add banner" }
      );
    }
  }
);


export const getBanners = createAsyncThunk(
   "banners/getBanners",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/banners`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong" }
      );
    }
  }
);


export const getBannerById = createAsyncThunk(
  "banners/getBannerById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/banners/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Banner not found" }
      );
    }
  }
);


export const updateBanner = createAsyncThunk(
  "banners/updateBanner",
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/banners/${id}`,
        updatedData,
        {
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeader(),
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to update banner" }
      );
    }
  }
);


export const deleteBanner = createAsyncThunk(
  "banners/deleteBanner",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/banners/${id}`, {
        headers: getAuthHeader(),
      });
      return id; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to delete banner" }
      );
    }
  }
);
