import apis from "../../services";
import { createAsyncThunk } from "@reduxjs/toolkit";

/***********    USER REDUX APIS     ***********/
const userLogin = createAsyncThunk("Users Login", async (body) =>
  apis.authLogin(body)
);
const getProfile = createAsyncThunk("Get Profile", async (id) =>
  apis.getProfile(id)
);

/***********    WALLET REDUX APIS     ***********/
const getWallet = createAsyncThunk(
  "Get Wallet Data",
  async (id) => await apis.getWallet(id)
);

/***********    STORE REDUX APIS     ***********/
// const getStoreCount = createAsyncThunk("GET Stores Count", async() => await apis.getStoreCount());
const getOneStore = createAsyncThunk(
  "GET Store data",
  async (id) => await apis.getStoreDetails(id)
);
const getAllStore = createAsyncThunk(
  "GET All Store data",
  async (id) => await apis.getStores(id)
);

const getAllProductWithCategory = createAsyncThunk(
  "GET All Product Category data",
  async ({ userId, sort_by, filterMin, filterMax }) =>
    await apis.getAllProductWithCategory(userId, sort_by, filterMin, filterMax)
);

const getStationData = createAsyncThunk(
  "GET ALL STATION DATA",
  async (search) => await apis.getStationData(search)
);
const getCoordinatorData = createAsyncThunk(
  "GET ALL COORDINATOR DATA",
  async (search) => await apis.getCoordinatorData(search)
);
const getCustomerData = createAsyncThunk(
  "GET ALL CUSTOMER DATA",
  async (id) => await apis.getCustomerData(id)
);

/***********    ADMIN USER REDUX APIS     ***********/
const adminLogin = createAsyncThunk("Admin Login", async (body) =>
  apis.adminLogin(body)
);

const reduxApis = {
  userLogin,
  getProfile,
  getWallet,
  adminLogin,
  getOneStore,
  getAllStore,
  getAllProductWithCategory,
  getStationData,
  getCoordinatorData,
  getCustomerData
};

export default reduxApis;
