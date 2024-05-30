import React, { useState, useEffect } from "react";
import { logout } from "../redux/slice/userSlice";
import apis from "../services";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import DropDownStatus from "../Components/DropDownStatus";
import reduxApis from "../redux/api";
import { messaging } from "../firebase";
import { getMessaging, getToken } from "firebase/messaging";
import { setStation } from "../redux/slice/stationSlice";

const StationScreen = () => {
  const [activeFilterBtn, setActiveFilterBtn] = useState("pending");
  const [search, setSearch] = useState("all");
  let { user } = useSelector((store) => store.user.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { station, loading } = useSelector((store) => store.station);
  console.log("STATION THROUGH REDUX API DATA", station);
  // console.log("loadingloadingloading",loading)

  const fetchStationData = () => {
    dispatch(reduxApis.getStationData(search));
  };
  // useEffect(() => {
  //   fetchStationData();
  // }, []);

  useEffect(() => {
    const timerId = setTimeout(() => {
      fetchStationData();
    }, 1000);
    return () => {
      clearTimeout(timerId);
    };
  }, [search]);
  console.log("searchsearch", search);

  // const {
  //   isLoading,
  //   error,
  //   refetch,
  //   data: getStationData,
  // } = useQuery({
  //   queryKey: ["getStationData"],
  //   queryFn: () => apis.getStationData(search),
  //   onError: (error) => {
  //     console.error("Error geting station data:", error);
  //   },
  // });
  // console.log("getStationData", getStationData);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const logoutHandler = async () => {
    await apis.authLogout({ user_id: user?.id });
    dispatch(logout());
    navigate("/login");
  };

  const { mutate, isPending } = useMutation({
    mutationFn: apis.orderStatusStation,
    onError: function ({ message }) {
      toast.error(message);
    },
    onSuccess: ({ data: statusStation, status }) => {
      console.log("statusStationstatusStation:", statusStation);
      if (status === 200) {
        fetchStationData();
        // dispatch(setStation(statusStation?.data));
      }
    },
  });

  const getOrderID = (orderID, status) => {
    console.log("ORDERID, STATUS", orderID, status);
    mutate({
      order_id: orderID,
      status: status,
    });
  };

  const { mutate: mutateUpdateProfile } = useMutation({
    mutationFn: apis.updateProfile,
    onError: function ({ message }) {},
    onSuccess: ({ data, status }) => {
      console.log("UPDATE PROFILE:", data);
      dispatch(setUser(data?.data));
    },
  });

  const fetchToken = async () => {
    return getToken(messaging, {
      vapidKey:
        "BEi5L-bkWNbgKBKL3KBiymjzMl1q_rIzhKpl2IhRI8nwE5SMFH2kmx1fXgPSbopXuEZi-7Z804u3s33FVO9EyTY",
    })
      .then(async (currentToken) => {
        console.log("currentTokencurrentToken", currentToken);
        if (currentToken) {
          if (user) {
            mutateUpdateProfile({ firebase_web_token: currentToken });
          }
        }
      })
      .catch((err) => {
        console.log("An error occurred while retrieving token. ", err);
      });
  };

  useEffect(() => {
    (async () => {
      if (user) {
        await fetchToken();
      }
    })();
  }, []);
  return (
    <>
      <div className="header">
        <img src="/assets/images/infyom.png" alt="logo" />
        <button onClick={logoutHandler}>Logout</button>
      </div>

      {/* {loading ? (
        <>
          <div className="loaderWrapper-cart">
            <div className="loader">LOADER</div>
          </div>
        </>
      ) : ( */}
      <>
        <div className="container mt-2 mb-5" id="station">
          <div className="container-search-filter">
            <div className="search-con">
              <input
                type="search"
                placeholder="Search"
                onChange={handleSearch}
                // defaultValue={search}
              />
            </div>
            <div className="filter-status-container">
              <button
                className={`pending ${
                  activeFilterBtn === "pending" ? "active-filter" : ""
                }`}
                onClick={() => setActiveFilterBtn("pending")}
              >
                Pending ( {station?.pending?.count} )
              </button>
              <button
                className={`preparing ${
                  activeFilterBtn === "preparing" ? "active-filter" : ""
                }`}
                onClick={() => setActiveFilterBtn("preparing")}
              >
                Preparing ( {station?.preparing?.count} )
              </button>
              <button
                className={`complete ${
                  activeFilterBtn === "completed" ? "active-filter" : ""
                }`}
                onClick={() => setActiveFilterBtn("completed")}
              >
                Completed ( {station?.completed?.count} )
              </button>
            </div>
          </div>

          {loading ? (
            <>
              <div className="loaderWrapper-cart">
                <div className="loader">LOADER</div>
              </div>
            </>
          ) : (
            <>
              <div className="row">
                {activeFilterBtn === "pending" && (
                  <>
                    {station?.pending?.orders.length > 0 ? (
                      station?.pending?.orders.map((pending, index) => {
                        return (
                          <React.Fragment>
                            {/* {console.log("pendingpending", pending)} */}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <h5 className="product-head">PRODUCTS:</h5>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {console.log("ordersorders", order)}
                                        <div className="products">
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>(x{order?.quantity})</span>
                                            </p>
                                            {/* <p className="status">
                                            {pending?.status == 0
                                              ? "(Pending)"
                                              : pending?.status == 2
                                              ? "(Preparing)"
                                              : "(Completed)"}
                                          </p> */}
                                            <DropDownStatus
                                              getOrderID={getOrderID}
                                              orderId={order?.id}
                                              defaultValue={
                                                order?.status == 0
                                                  ? "Pending"
                                                  : order?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"
                                              }
                                              id={
                                                order?.status == 0
                                                  ? 0
                                                  : order?.status == 2
                                                  ? 2
                                                  : 4
                                              }
                                            />
                                          </div>
                                          {order?.sale_item_addons?.map(
                                            (addons, index) => {
                                              return (
                                                <>
                                                  {/* {
                                                  console.log("addons",addons)
                                                } */}
                                                  <div className="addons">
                                                    <div className="one-addons">
                                                      <p>{addons?.value}</p>
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            }
                                          )}
                                        </div>
                                      </>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <p className="no-order-found">
                        No orders are currently on pending.
                      </p>
                    )}
                  </>
                )}
                {activeFilterBtn === "preparing" && (
                  <>
                    {station?.preparing?.orders.length > 0 ? (
                      station?.preparing?.orders.map((pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {console.log("pendingpending", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <h5 className="product-head">PRODUCTS:</h5>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {/* {console.log("ordersorders", order)} */}
                                        <div className="products">
                                          {/* <h5>PRODUCTS:</h5> */}
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>x{order?.quantity}</span>
                                            </p>
                                            {/* <p className="status">
                                              {pending?.status == 0
                                                ? "(Pending)"
                                                : pending?.status == 2
                                                ? "(Preparing)"
                                                : "(Completed)"}
                                            </p> */}
                                            <DropDownStatus
                                              getOrderID={getOrderID}
                                              orderId={order?.id}
                                              defaultValue={
                                                order?.status == 0
                                                  ? "Pending"
                                                  : order?.status == 2
                                                  ? "Preparing"
                                                  : "Completed"
                                              }
                                              id={
                                                order?.status == 0
                                                  ? 0
                                                  : order?.status == 2
                                                  ? 2
                                                  : 4
                                              }
                                            />
                                          </div>
                                          {order?.sale_item_addons?.map(
                                            (addons, index) => {
                                              return (
                                                <>
                                                  <div className="addons">
                                                    <div className="one-addons">
                                                      <p>{addons?.value}</p>
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            }
                                          )}
                                        </div>
                                      </>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <p className="no-order-found">
                        No orders are currently being prepared.
                      </p>
                    )}
                  </>
                )}
                {activeFilterBtn === "completed" && (
                  <>
                    {station?.completed?.orders.length > 0 ? (
                      station?.completed?.orders.map((pending, index) => {
                        return (
                          <React.Fragment key={index}>
                            {console.log("pendingpending", pending)}
                            <div className="col-4 mb-4">
                              <div className="main-container">
                                <div className="product-container-main">
                                  <div className="orderID-con">
                                    <p>Order ID</p>
                                    <p>#{pending?.id}</p>
                                  </div>
                                  <h5 className="product-head">PRODUCTS:</h5>
                                  {pending?.sale_items?.map((order, index) => {
                                    return (
                                      <>
                                        {console.log("ordersorders", order[1])}
                                        <div className="products">
                                          {/* <h5>PRODUCTS:</h5> */}
                                          <div className="one">
                                            <p className="productName">
                                              {order?.product?.name}{" "}
                                              <span>x{order?.quantity}</span>
                                            </p>
                                            <p className="status" style={{color:"#e0201c"}}>
                                              {order?.status == 0
                                                ? "Pending"
                                                : order?.status == 2
                                                ? "Preparing"
                                                : "Completed"}
                                            </p>
                                            {/* <DropDownStatus
                                            getOrderID={getOrderID}
                                            orderId={order?.id}
                                          /> */}
                                          </div>
                                          {order?.sale_item_addons?.map(
                                            (addons, index) => {
                                              return (
                                                <>
                                                  <div className="addons">
                                                    <div className="one-addons">
                                                      <p>{addons?.value}</p>
                                                    </div>
                                                  </div>
                                                </>
                                              );
                                            }
                                          )}
                                        </div>
                                      </>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </React.Fragment>
                        );
                      })
                    ) : (
                      <p className="no-order-found">
                        No orders have been completed yet
                      </p>
                    )}
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </>
      {/* )} */}
    </>
  );
};

export default StationScreen;
