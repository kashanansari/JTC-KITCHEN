import { configureStore } from "@reduxjs/toolkit";
import userReducers from "./slice/userSlice";
import stationSlice from "./slice/stationSlice";
import { persistReducer } from "redux-persist";
import { combineReducers } from "redux";
import storage from "redux-persist/lib/storage";
import CoordinatorSlice from "./slice/CoordinatorSlice";
import CustomerSlice from "./slice/CustomerSlice";

const reducers = combineReducers({
  user: userReducers,
  station: stationSlice,
  coordinator: CoordinatorSlice,
  customer: CustomerSlice,
});
const persistConfig = {
  key: "user",
  storage,
};
const persistedReducer = persistReducer(persistConfig, reducers);
export default configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
