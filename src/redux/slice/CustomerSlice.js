import { createSlice } from "@reduxjs/toolkit";
import reduxApis from "../api";
import { startTransition } from "react";

const initialState = {
  loading: false,
  // startTransition: [],
  // productDetails: {},
  // cart: null,
  // error: null,
  customer: [],
  newOrders: [],
  newOrdersStatus: [],
};

//MOMENT LIBRARY

const customerSlice = createSlice({
  name: "customer",
  initialState: initialState,
  reducers: {
    setCustomer: (state, action) => {
      state.customer = action.payload;
    },
    addNewOrder: (state, action) => {
      if (!Array.isArray(state.newOrders)) {
        state.newOrders = [];
      }
      state.newOrders.push({
        id: action.payload,
        expiresAt: Date.now() + 300000,
      });
    },
    removeExpiredOrders: (state) => {
      const now = Date.now();
      state.newOrders = state.newOrders.filter(
        (order) => order.expiresAt > now
      );
    },
    addNewOrderStatus: (state, action) => {
      if (!Array.isArray(state.newOrdersStatus)) {
        state.newOrdersStatus = [];
      }
      state.newOrdersStatus.push({
        id: action.payload,
        expiresAt: Date.now() + 300000,
      });
    },
    removeExpiredOrdersStatus: (state) => {
      const now = Date.now();
      state.newOrdersStatus = state.newOrdersStatus.filter(
        (order) => order.expiresAt > now
      );
    },
  }, // You can add any synchronous actions here if needed
  extraReducers: (builder) => {
    // Handles the asynchronous action reduxApis.getAllStore
    builder
      .addCase(reduxApis.getCustomerData.pending, (state) => {
        // console.log("pendinggg call");
        state.loading = true;
      })
      .addCase(reduxApis.getCustomerData.fulfilled, (state, action) => {
        // console.log("fulfilled call");
        state.loading = false;
        console.log(action?.payload?.data?.data, "REDUX PRODUCT DATA");
        state.customer = action?.payload?.data?.data;
      })
      .addCase(
        reduxApis.getCustomerData.rejected,

        (state, action) => {
          // console.log("rejected call");
          state.loading = false;
          state.error = action.payload;
        }
      );

    // Handles the asynchronous action reduxApis.getOneStore
    // builder
    //   .addCase(reduxApis.getOneStore.pending, (state) => {
    //     state.loading = true;
    //   })
    //   .addCase(reduxApis.getOneStore.fulfilled, (state, action) => {
    //     state.loading = false;
    //     state.productDetails = action.payload.data.storeData;
    //   })
    //   .addCase(reduxApis.getOneStore.rejected, (state, action) => {
    //     state.loading = false;
    //     state.error = action.payload;
    //   });
  },
});
export const {
  setCustomer,
  addNewOrder,
  removeExpiredOrders,
  addNewOrderStatus,
  removeExpiredOrdersStatus,
} = customerSlice.actions;

export default customerSlice.reducer;
