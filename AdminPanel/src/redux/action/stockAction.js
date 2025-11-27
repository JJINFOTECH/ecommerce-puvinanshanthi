import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";




export const getStocks = createAsyncThunk(
  "stock/getStocks",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getStockById = createAsyncThunk(
  "stock/getStockById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getStockByProduct = createAsyncThunk(
  "stock/getStockByProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock/product/${productId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getStockByVariant = createAsyncThunk(
  "stock/getStockByVariant",
  async (variantId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock/variant/${variantId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const getLowStock = createAsyncThunk(
  "stock/getLowStock",
  async (threshold = 20, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock/low-stock?threshold=${threshold}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const createStock = createAsyncThunk(
  "stock/createStock",
  async (stockData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock`, {
        productId: stockData.productId,
        productVariantId: stockData.productVariantId,
        quantity: stockData.quantity,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const updateStock = createAsyncThunk(
  "stock/updateStock",
  async ({ id, stockData }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/stock/${id}`, {
        quantity: stockData.quantity,
        productName: stockData.productName, 
        reason: stockData.reason,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const addStock = createAsyncThunk(
  "stock/addStock",
  async ({ id, movementData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/${id}/add`, movementData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const removeStock = createAsyncThunk(
  "stock/removeStock",
  async ({ id, movementData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/${id}/remove`, movementData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const adjustStock = createAsyncThunk(
  "stock/adjustStock",
  async ({ id, movementData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/${id}/adjust`, movementData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const reserveStock = createAsyncThunk(
  "stock/reserveStock",
  async ({ id, reserveData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/${id}/reserve`, reserveData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const releaseStock = createAsyncThunk(
  "stock/releaseStock",
  async ({ id, reserveData }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/stock/${id}/release`, reserveData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getStockMovements = createAsyncThunk(
  "stock/getStockMovements",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stock/${id}/movements`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteStock = createAsyncThunk(
  "stock/deleteStock",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/stock/${id}`);
      return { id, data: response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);