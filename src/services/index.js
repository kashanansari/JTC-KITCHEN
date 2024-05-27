import axios from "axios";

const createBackendServer = (baseURL) => {
  const api = axios.create({
    baseURL: `${baseURL}`,
    withCredentials: false,
    headers: {
      Accept: "application/json",
    },
    timeout: 60 * 1000,
  });

  //Interceptor
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // Change 'your_token_key' to the actual key used in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const message = error?.response?.data?.message;
      error.message = message ?? error.message;
      if (error?.response?.data?.errors)
        error.errors = error?.response?.data?.errors;
      return Promise.reject(error);
    }
  );

  const headers = {
    "Content-Type": "multipart/form-data",
  };

  /*==========    GET REQUESTS    ==========*/

  const getProfile = async (id) => await api.get(`/api/user/${id}`);

  /*==========    POST REQUESTS JTC   ==========*/
  const authLogin = async (body) =>
    api.post("kitchen/accounts-employees/login", body);

  const getCustomerData = (id) => api.get(`kitchen/customer-orders`);

  /*==========    GET REQUESTS  JTC ==========*/

  const getAllProductWithCategory = async (
    userId,
    sort_by,
    filterMin,
    filterMax
  ) =>
    await api.get(
      `shopjts/category_shop?userId=${userId}&filter[sort_by_price]=${sort_by}&filter[min]=${filterMin}&filter[max]=${filterMax}`
    );

  const getStoreDetails = async (id) => api.get(`store/slug/${id}?type=store`);

  const generateUserReferral = (id) => api.post(`user/referral/${id}`);
  //Returning all the API
  return {
    getStoreDetails,

    authLogin,

    getProfile,

    generateUserReferral,

    getAllProductWithCategory,
    getCustomerData,
  };
};

const apis = createBackendServer(import.meta.env.VITE_REACT_APP_SERVER_URL);

export default apis;
