import { createSlice } from "@reduxjs/toolkit";
import {
  getStocks,
  getStockById,
  getStockByProduct,
  getStockByVariant,
  getLowStock,
  createStock,
  updateStock,
  addStock,
  removeStock,
  adjustStock,
  reserveStock,
  releaseStock,
  getStockMovements,
  deleteStock,
} from "../action/stockAction";

const initialState = {
  stockList: [],
  selectedStock: null,
  stockMovements: [],
  lowStockItems: [],
  loading: false,
  error: null,
};

const stockSlice = createSlice({
  name: "stocks",
  initialState,
  reducers: {
    clearSelectedStock: (state) => {
      state.selectedStock = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      
      .addCase(getStocks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStocks.fulfilled, (state, action) => {
        state.loading = false;
        state.stockList = action.payload;
      })
      .addCase(getStocks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(getStockById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStockById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedStock = action.payload;
      })
      .addCase(getStockById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(getStockByProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStockByProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedStock = action.payload;
      })
      .addCase(getStockByProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(getStockByVariant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStockByVariant.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedStock = action.payload;
      })
      .addCase(getStockByVariant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(getLowStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLowStock.fulfilled, (state, action) => {
        state.loading = false;
        state.lowStockItems = action.payload;
      })
      .addCase(getLowStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(createStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStock.fulfilled, (state, action) => {
        state.loading = false;
        state.stockList.push(action.payload);
      })
      .addCase(createStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(updateStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
        state.selectedStock = action.payload;
      })
      .addCase(updateStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(addStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
      })
      .addCase(addStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    
      .addCase(removeStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
      })
      .addCase(removeStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(adjustStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adjustStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
      })
      .addCase(adjustStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(reserveStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(reserveStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
      })
      .addCase(reserveStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

     
      .addCase(releaseStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(releaseStock.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.stockList.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.stockList[index] = action.payload;
        }
      })
      .addCase(releaseStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(getStockMovements.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStockMovements.fulfilled, (state, action) => {
        state.loading = false;
        state.stockMovements = action.payload;
      })
      .addCase(getStockMovements.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

   
      .addCase(deleteStock.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStock.fulfilled, (state, action) => {
        state.loading = false;
        state.stockList = state.stockList.filter((s) => s.id !== action.payload.id);
      })
      .addCase(deleteStock.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedStock, clearError } = stockSlice.actions;
export default stockSlice.reducer;