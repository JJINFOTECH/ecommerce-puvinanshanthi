import { createSlice } from "@reduxjs/toolkit";
import {
  addBanner,
  getBanners,
  getBannerById,
  updateBanner,
  deleteBanner,
} from "../action/bannerAction";

const bannerSlice = createSlice({
  name: "banners",
  initialState: {
    bannerList: [],
    selectedBanner: null,
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    clearSelectedBanner: (state) => {
      state.selectedBanner = null;
    },
    clearBannerMessage: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
     
      .addCase(addBanner.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addBanner.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
      
        if (Array.isArray(state.bannerList)) {
          state.bannerList.push(action.payload);
        } else if (state.bannerList?.data && Array.isArray(state.bannerList.data)) {
          state.bannerList.data.push(action.payload);
        }
      })
      .addCase(addBanner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(getBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBanners.fulfilled, (state, action) => {
        state.loading = false;
        state.bannerList = action.payload;
      })
      .addCase(getBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

   
      .addCase(getBannerById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBannerById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBanner = action.payload;
      })
      .addCase(getBannerById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateBanner.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateBanner.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        
       
        if (Array.isArray(state.bannerList)) {
          const index = state.bannerList.findIndex(
            (banner) => banner.id === action.payload.id
          );
          if (index !== -1) {
            state.bannerList[index] = action.payload;
          }
        } else if (state.bannerList?.data && Array.isArray(state.bannerList.data)) {
          const index = state.bannerList.data.findIndex(
            (banner) => banner.id === action.payload.id
          );
          if (index !== -1) {
            state.bannerList.data[index] = action.payload;
          }
        }
        
       
        if (state.selectedBanner?.id === action.payload.id) {
          state.selectedBanner = action.payload;
        }
      })
      .addCase(updateBanner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteBanner.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBanner.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        
        
        if (Array.isArray(state.bannerList)) {
          state.bannerList = state.bannerList.filter(
            (banner) => banner.id !== action.payload
          );
        } else if (state.bannerList?.data && Array.isArray(state.bannerList.data)) {
          state.bannerList.data = state.bannerList.data.filter(
            (banner) => banner.id !== action.payload
          );
        }
        
       
        if (state.selectedBanner?.id === action.payload) {
          state.selectedBanner = null;
        }
      })
      .addCase(deleteBanner.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedBanner, clearBannerMessage } = bannerSlice.actions;
export default bannerSlice.reducer;