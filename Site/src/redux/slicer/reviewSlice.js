import { createSlice } from "@reduxjs/toolkit";
import {
  createReview,
  getReviews,
  getReviewById,
  getReviewsByProductId,
  getReviewStats,
} from "../action/reviewAction";

const reviewSlice = createSlice({
  name: "reviews",
  initialState: {
    reviewList: [],
    productReviews: [],
    selectedReview: null,
    stats: null,
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    clearSelectedReview: (state) => {
      state.selectedReview = null;
    },
    clearReviewMessage: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(createReview.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createReview.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.reviewList.push(action.payload);
        state.productReviews.push(action.payload);
      })
      .addCase(createReview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(getReviews.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviewList = action.payload;
      })
      .addCase(getReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(getReviewById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReviewById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedReview = action.payload;
      })
      .addCase(getReviewById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(getReviewsByProductId.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReviewsByProductId.fulfilled, (state, action) => {
        state.loading = false;
        state.productReviews = action.payload;
      })
      .addCase(getReviewsByProductId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  
      .addCase(getReviewStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(getReviewStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(getReviewStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedReview, clearReviewMessage } = reviewSlice.actions;
export default reviewSlice.reducer;
