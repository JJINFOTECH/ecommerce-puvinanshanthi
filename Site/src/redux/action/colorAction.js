import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getColors = createAsyncThunk(
  "colors/getColors",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/colors`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch colors"
      );
    }
  }
);

export const getColorById = createAsyncThunk(
  "colors/getColorById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/colors/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch color"
      );
    }
  }
);

export const createColor = createAsyncThunk(
  "colors/createColor",
  async (colorData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/colors`,
        colorData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create color"
      );
    }
  }
);

export const updateColor = createAsyncThunk(
  "colors/updateColor",
  async ({ id, colorData }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/colors/${id}`,
        colorData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update color"
      );
    }
  }
);

export const deleteColor = createAsyncThunk(
  "colors/deleteColor",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/colors/${id}`, {
        headers: getAuthHeader(),
      });
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete color"
      );
    }
  }
);