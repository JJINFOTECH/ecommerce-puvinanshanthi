import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_BASE_URL } from "../baseurl";



const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};


export const createReview = createAsyncThunk(
  "reviews/createReview",
  async ({ productId, rating, comment }, { rejectWithValue }) => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        throw new Error("User not logged in (user missing)");
      }

      const parsedUser = JSON.parse(storedUser);
      const userId = parsedUser?.id; 

      if (!userId) {
        throw new Error("User ID missing from stored user");
      }

      const response = await axios.post(
        `${API_BASE_URL}/reviews`,
        {
          userId,    
          productId,
          rating,
          comment,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      console.log("Create Review Error:", error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data || { message: "Failed to create review" }
      );
    }
  }
);



export const getReviews = createAsyncThunk(
  "reviews/getReviews",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch reviews" }
      );
    }
  }
);


export const getReviewById = createAsyncThunk(
  "reviews/getReviewById",
  async (reviewId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/reviews/${reviewId}`, {
        headers: getAuthHeader(),
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Review not found" }
      );
    }
  }
);


export const getReviewsByProductId = createAsyncThunk(
  "reviews/getReviewsByProductId",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/reviews?productId=${productId}`,
        { headers: getAuthHeader() }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch product reviews" }
      );
    }
  }
);


export const getReviewStats = createAsyncThunk(
  "reviews/getReviewStats",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/reviews/product/${productId}/stats`,
        { headers: getAuthHeader() }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to fetch review stats" }
      );
    }
  }
);
