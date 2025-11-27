import { createSlice } from "@reduxjs/toolkit";
import {
  addOffer,
  updateOffer,
  getOffers,
  getOfferById,
  deleteOffer,
  toggleOfferStatus,
} from "../action/offerAction";

const initialState = {
  offerList: [],
  selectedOffer: null,
  loading: false,
  error: null,
};

const offerSlice = createSlice({
  name: "offers",
  initialState,
  reducers: {
    clearSelectedOffer: (state) => {
      state.selectedOffer = null;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    
    builder
      .addCase(getOffers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.offerList = action.payload?.data || [];
      })
      .addCase(getOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(getOfferById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOfferById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedOffer = action.payload?.data || null;
      })
      .addCase(getOfferById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

   
    builder
      .addCase(addOffer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addOffer.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    
    builder
      .addCase(updateOffer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOffer.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });


    builder
      .addCase(deleteOffer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOffer.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteOffer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

   
    builder
      .addCase(toggleOfferStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleOfferStatus.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(toggleOfferStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedOffer, clearError } = offerSlice.actions;
export default offerSlice.reducer;
