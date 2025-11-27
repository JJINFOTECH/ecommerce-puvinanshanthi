import { createSlice } from "@reduxjs/toolkit";
import { getColors, getColorById, createColor, updateColor, deleteColor } from "../action/colorAction";

const colorSlice = createSlice({
  name: "colors",
  initialState: {
    colorList: [],
    selectedColor: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedColor: (state) => {
      state.selectedColor = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getColors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getColors.fulfilled, (state, action) => {
        state.loading = false;
        state.colorList = action.payload;
      })
      .addCase(getColors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getColorById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getColorById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedColor = action.payload;
      })
      .addCase(getColorById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createColor.fulfilled, (state, action) => {
        state.loading = false;
        state.colorList.push(action.payload);
      })
      .addCase(createColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateColor.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.colorList.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
          state.colorList[index] = action.payload;
        }
      })
      .addCase(updateColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteColor.fulfilled, (state, action) => {
        state.loading = false;
        state.colorList = state.colorList.filter(c => c.id !== action.payload);
      })
      .addCase(deleteColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedColor, clearError } = colorSlice.actions;
export default colorSlice.reducer;