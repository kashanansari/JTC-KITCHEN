import { createSlice } from "@reduxjs/toolkit";
import reduxApis from "../api";
import { startTransition } from "react";

const initialState = {
  loading: false,
  // startTransition: [],
  // productDetails: {},
  // cart: null,
  // error: null,
  coordinator: [],
};

const coordinatorSlice = createSlice({
  name: "coordinator",
  initialState: initialState,
  reducers: {
    setCoordinator: (state, action) => {
      state.coordinator = action.payload;
    },

  }, // You can add any synchronous actions here if needed
  extraReducers: (builder) => {
    // Handles the asynchronous action reduxApis.getAllStore
    builder
      .addCase(reduxApis.getCoordinatorData.pending, (state) => {
        console.log("pendinggg call")
        state.loading = true;
      })
      .addCase(
        reduxApis.getCoordinatorData.fulfilled,
        (state, action) => {
          console.log("fulfilled call");
          state.loading = false;
          console.log(action?.payload?.data?.data , "REDUX PRODUCT DATA")
          state.coordinator = action?.payload?.data?.data;
        }
      )
      .addCase(
        reduxApis.getCoordinatorData.rejected,
        
        (state, action) => {
          console.log("rejected call");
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
export const { setCoordinator } = coordinatorSlice.actions;

export default coordinatorSlice.reducer;
