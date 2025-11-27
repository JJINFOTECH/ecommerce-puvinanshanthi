import { createSlice } from "@reduxjs/toolkit";
import {
  getSubcategories,
  getSubcategoryById,
  getSubcategoriesByCategory,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory,
} from "../action/subcategoryAction";

const subcategorySlice = createSlice({
  name: "subcategories",
  initialState: {
    subcategories: [],
    selectedSubcategory: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedSubcategory: (state) => {
      state.selectedSubcategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
   
      .addCase(getSubcategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubcategories.fulfilled, (state, action) => {
        state.loading = false;
        state.subcategories = action.payload;
      })
      .addCase(getSubcategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    
      .addCase(getSubcategoryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubcategoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSubcategory = action.payload;
      })
      .addCase(getSubcategoryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
    
      .addCase(getSubcategoriesByCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubcategoriesByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.subcategories = action.payload;
      })
      .addCase(getSubcategoriesByCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
 
      .addCase(createSubcategory.fulfilled, (state, action) => {
        state.subcategories.push(action.payload);
      })
     
      .addCase(updateSubcategory.fulfilled, (state, action) => {
        const index = state.subcategories.findIndex(
          (sub) => sub.id === action.payload.id
        );
        if (index !== -1) {
          state.subcategories[index] = action.payload;
        }
      })
  
      .addCase(deleteSubcategory.fulfilled, (state, action) => {
        state.subcategories = state.subcategories.filter(
          (sub) => sub.id !== action.payload
        );
      });
  },
});

export const { clearSelectedSubcategory } = subcategorySlice.actions;
export default subcategorySlice.reducer;