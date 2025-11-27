import { createSlice } from "@reduxjs/toolkit";
import { getHumanCategories, getHumanCategoryById } from "../action/humancategoryAction";


const humanCategorySlice = createSlice({
  name: "humanCategories",
  initialState: {
    humanCategories: [],
    selectedHumanCategory: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedHumanCategory: (state) => {
      state.selectedHumanCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(getHumanCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHumanCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.humanCategories = action.payload;
      })
      .addCase(getHumanCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

  
      .addCase(getHumanCategoryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHumanCategoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedHumanCategory = action.payload;
      })
      .addCase(getHumanCategoryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedHumanCategory } = humanCategorySlice.actions;
export default humanCategorySlice.reducer;
