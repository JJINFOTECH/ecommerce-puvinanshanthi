import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};


export const getSubcategories = createAsyncThunk(
  "subcategories/getSubcategories",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/subcategories`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch subcategories"
      );
    }
  }
);

export const getSubcategoryById = createAsyncThunk(
  "subcategories/getSubcategoryById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/subcategories/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch subcategory"
      );
    }
  }
);

export const getSubcategoriesByCategory = createAsyncThunk(
  "subcategories/getSubcategoriesByCategory",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/subcategories/category/${categoryId}`,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch subcategories"
      );
    }
  }
);


export const createSubcategory = createAsyncThunk(
  "subcategories/createSubcategory",
  async (subcategoryData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/subcategories`,
        subcategoryData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create subcategory"
      );
    }
  }
);

export const updateSubcategory = createAsyncThunk(
  "subcategories/updateSubcategory",
  async ({ id, subcategoryData }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/subcategories/${id}`,
        subcategoryData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update subcategory"
      );
    }
  }
);

export const deleteSubcategory = createAsyncThunk(
  "subcategories/deleteSubcategory",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/subcategories/${id}`, {
        headers: getAuthHeader(),
      });
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete subcategory"
      );
    }
  }
);