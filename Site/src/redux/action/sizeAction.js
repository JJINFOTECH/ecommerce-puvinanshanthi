import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getSizes = createAsyncThunk(
  "sizes/getSizes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/sizes`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch sizes"
      );
    }
  }
);

export const getSizeById = createAsyncThunk(
  "sizes/getSizeById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/sizes/${id}`, {
        headers: getAuthHeader(),
      });
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch size"
      );
    }
  }
);

export const createSize = createAsyncThunk(
  "sizes/createSize",
  async (sizeData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/sizes`,
        sizeData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create size"
      );
    }
  }
);

export const updateSize = createAsyncThunk(
  "sizes/updateSize",
  async ({ id, sizeData }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_BASE_URL}/sizes/${id}`,
        sizeData,
        { headers: getAuthHeader() }
      );
      return response.data.data || response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update size"
      );
    }
  }
);

export const deleteSize = createAsyncThunk(
  "sizes/deleteSize",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/sizes/${id}`, {
        headers: getAuthHeader(),
      });
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete size"
      );
    }
  }
);